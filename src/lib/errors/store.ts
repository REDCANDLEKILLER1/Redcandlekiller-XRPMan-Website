// ─────────────────────────────────────────────────────────────
// Diagnostics store — IndexedDB persistence with ring-buffer
// bounding (250 entries per spec). All calls are client-only and
// fail soft: a storage failure must never crash the app or
// trigger a toast loop.
// ─────────────────────────────────────────────────────────────

import type { AppErrorRecord } from "./types";

const DB_NAME = "xrpman-diagnostics";
const DB_VERSION = 1;
const STORE = "errors";
export const MAX_RECORDS = 250;

function hasIndexedDB(): boolean {
  return typeof window !== "undefined" && "indexedDB" in window;
}

let dbPromise: Promise<IDBDatabase> | null = null;

function openDb(): Promise<IDBDatabase> {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE)) {
          const store = db.createObjectStore(STORE, { keyPath: "id" });
          store.createIndex("timestamp", "timestamp");
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => {
        dbPromise = null;
        reject(request.error);
      };
    });
  }
  return dbPromise;
}

function txDone(tx: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}

function requestResult<T>(req: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveRecord(record: AppErrorRecord): Promise<void> {
  if (!hasIndexedDB()) return;
  try {
    const db = await openDb();
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).put(record);
    await txDone(tx);
    await enforceLimit();
  } catch {
    // Fail soft — diagnostics must never break the app.
  }
}

export async function getRecord(id: string): Promise<AppErrorRecord | null> {
  if (!hasIndexedDB()) return null;
  try {
    const db = await openDb();
    const tx = db.transaction(STORE, "readonly");
    const result = await requestResult(tx.objectStore(STORE).get(id));
    return (result as AppErrorRecord | undefined) ?? null;
  } catch {
    return null;
  }
}

/** All records, newest first. */
export async function listRecords(): Promise<AppErrorRecord[]> {
  if (!hasIndexedDB()) return [];
  try {
    const db = await openDb();
    const tx = db.transaction(STORE, "readonly");
    const all = await requestResult(
      tx.objectStore(STORE).getAll() as IDBRequest<AppErrorRecord[]>,
    );
    return all.sort((a, b) => (a.lastSeenAt < b.lastSeenAt ? 1 : -1));
  } catch {
    return [];
  }
}

/** Increment the occurrence count on an existing deduplicated record. */
export async function bumpRecord(
  id: string,
  lastSeenAt: string,
): Promise<AppErrorRecord | null> {
  if (!hasIndexedDB()) return null;
  try {
    const db = await openDb();
    const tx = db.transaction(STORE, "readwrite");
    const store = tx.objectStore(STORE);
    const existing = (await requestResult(store.get(id))) as
      | AppErrorRecord
      | undefined;
    if (!existing) return null;
    const updated: AppErrorRecord = {
      ...existing,
      count: existing.count + 1,
      lastSeenAt,
    };
    store.put(updated);
    await txDone(tx);
    return updated;
  } catch {
    return null;
  }
}

export async function clearRecords(): Promise<void> {
  if (!hasIndexedDB()) return;
  try {
    const db = await openDb();
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).clear();
    await txDone(tx);
  } catch {
    // Fail soft.
  }
}

/** Ring-buffer behavior: delete the oldest entries beyond the cap. */
async function enforceLimit(): Promise<void> {
  const db = await openDb();
  const tx = db.transaction(STORE, "readwrite");
  const store = tx.objectStore(STORE);
  const count = await requestResult(store.count());
  if (count > MAX_RECORDS) {
    let toDelete = count - MAX_RECORDS;
    const index = store.index("timestamp");
    await new Promise<void>((resolve, reject) => {
      const cursorReq = index.openCursor();
      cursorReq.onsuccess = () => {
        const cursor = cursorReq.result;
        if (cursor && toDelete > 0) {
          cursor.delete();
          toDelete--;
          cursor.continue();
        } else {
          resolve();
        }
      };
      cursorReq.onerror = () => reject(cursorReq.error);
    });
  }
  await txDone(tx);
}
