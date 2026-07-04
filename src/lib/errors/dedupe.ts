// Deduplication — same code + operation within a short window is
// aggregated instead of producing a new record and toast storm.

export const DEDUPE_WINDOW_MS = 30_000;

export function dedupeKey(code: string, operation?: string): string {
  return `${code}::${operation ?? ""}`;
}

export interface DedupeCandidate {
  key: string;
  lastSeenAtMs: number;
}

export function isDuplicate(
  previous: DedupeCandidate | undefined,
  key: string,
  nowMs: number,
  windowMs: number = DEDUPE_WINDOW_MS,
): boolean {
  if (!previous) return false;
  if (previous.key !== key) return false;
  return nowMs - previous.lastSeenAtMs <= windowMs;
}

/** In-memory recent-error tracker used by reportAppError. */
export class DedupeTracker {
  private recent = new Map<string, { lastSeenAtMs: number; recordId: string }>();

  /**
   * Returns the record id of the existing entry when this event is a
   * duplicate inside the window, otherwise registers it and returns null.
   */
  check(
    key: string,
    recordId: string,
    nowMs: number,
    windowMs: number = DEDUPE_WINDOW_MS,
  ): string | null {
    const prev = this.recent.get(key);
    if (prev && nowMs - prev.lastSeenAtMs <= windowMs) {
      prev.lastSeenAtMs = nowMs;
      return prev.recordId;
    }
    this.recent.set(key, { lastSeenAtMs: nowMs, recordId });
    // Bound the map so long sessions do not grow unbounded.
    if (this.recent.size > 200) {
      const oldest = this.recent.keys().next().value;
      if (oldest !== undefined) this.recent.delete(oldest);
    }
    return null;
  }

  /**
   * Drop a single key so the next occurrence is treated as brand new.
   * Used when the persisted record a key points at has disappeared
   * (e.g. the user cleared the diagnostics log) — otherwise the stale
   * reference would swallow the next matching error.
   */
  forget(key: string): void {
    this.recent.delete(key);
  }

  reset(): void {
    this.recent.clear();
  }
}
