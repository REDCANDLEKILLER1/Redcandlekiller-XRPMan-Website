// ─────────────────────────────────────────────────────────────
// reportAppError — the single entry point for meaningful handled
// errors. Pipeline: sanitize → normalize → persist → emit to the
// diagnostics store → trigger the clickable toast.
// ─────────────────────────────────────────────────────────────

import {
  currentRoute,
  getAppVersion,
  getBrowserSummary,
  getCommitSha,
  isOnline,
} from "@/lib/env";
import { emit } from "./bus";
import { isValidErrorCode } from "./codes";
import { DedupeTracker, dedupeKey } from "./dedupe";
import { describeError, sanitizeDetails, sanitizeString } from "./sanitize";
import { bumpRecord, saveRecord } from "./store";
import type { AppErrorRecord, ReportAppErrorInput } from "./types";

const tracker = new DedupeTracker();

function makeId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `err-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export async function reportAppError(
  input: ReportAppErrorInput,
): Promise<AppErrorRecord | null> {
  // Diagnostics are client-side; server-side calls are a no-op.
  if (typeof window === "undefined") return null;

  const now = new Date();
  const nowIso = now.toISOString();
  const code = isValidErrorCode(input.code) ? input.code : "XRPMAN-UNKNOWN-000";
  const key = dedupeKey(code, input.operation);
  const id = makeId();

  // Duplicate inside the window → aggregate on the existing record,
  // no new toast (noise control).
  const existingId = tracker.check(key, id, now.getTime());
  if (existingId) {
    const updated = await bumpRecord(existingId, nowIso);
    if (updated) {
      emit("recordsChanged", undefined);
      return updated;
    }
    // The persisted record this key pointed at is gone — most commonly
    // because the user cleared the diagnostics log inside the dedupe
    // window. Forget the stale reference and fall through to create a
    // fresh record + clickable toast so the error is never swallowed.
    tracker.forget(key);
    tracker.check(key, id, now.getTime());
  }

  const described = describeError(input.error);
  const record: AppErrorRecord = {
    id,
    code,
    severity: input.severity,
    timestamp: nowIso,
    message: input.error ? described.message : sanitizeString(input.userMessage),
    userMessage: sanitizeString(input.userMessage),
    source: sanitizeString(input.source),
    route: currentRoute(),
    operation: input.operation ? sanitizeString(input.operation) : undefined,
    status: input.status,
    retryable: input.retryable,
    details: sanitizeDetails(input.details),
    stack: described.stack,
    appVersion: getAppVersion(),
    commitSha: getCommitSha(),
    userAgent: getBrowserSummary(),
    online: isOnline(),
    count: 1,
    lastSeenAt: nowIso,
  };

  await saveRecord(record);
  emit("recordsChanged", undefined);
  emit("toast", {
    recordId: record.id,
    code: record.code,
    severity: record.severity,
    userMessage: record.userMessage,
    timestamp: record.timestamp,
    count: record.count,
  });

  return record;
}

/**
 * Clear the in-memory dedupe state. Called after the diagnostics log is
 * cleared so a subsequent identical error starts a fresh record, and by
 * unit tests to isolate cases.
 */
export function resetErrorDedupe(): void {
  tracker.reset();
}
