// ─────────────────────────────────────────────────────────────
// Content provenance guardrail.
// Every public factual claim carries a source status. Only
// OWNER_CONFIRMED and EXTERNALLY_VERIFIED facts may render as
// public fact; INTERNAL_CONTEXT and PENDING_VERIFICATION are
// excluded from render so private or unverified context cannot
// silently ship as published fact.
// ─────────────────────────────────────────────────────────────

export type SourceStatus =
  | "OWNER_CONFIRMED" // owner explicitly provided/approved for publication
  | "EXTERNALLY_VERIFIED" // confirmed against a verifiable external source
  | "INTERNAL_CONTEXT" // known internally, NOT approved for public render
  | "PENDING_VERIFICATION"; // asserted but not yet verified

/** Source statuses that are allowed to render as public fact. */
export const PUBLIC_SOURCE_STATUSES: readonly SourceStatus[] = [
  "OWNER_CONFIRMED",
  "EXTERNALLY_VERIFIED",
] as const;

/** True only for facts cleared to render publicly. */
export function isPublicFact(status: SourceStatus): boolean {
  return PUBLIC_SOURCE_STATUSES.includes(status);
}

/** Anything carrying a `sourceStatus` field. */
export interface Sourced {
  sourceStatus: SourceStatus;
}

/** Keep only items cleared for public render. */
export function publicOnly<T extends Sourced>(items: T[]): T[] {
  return items.filter((item) => isPublicFact(item.sourceStatus));
}

/**
 * Render-safe accessor for a single field: returns the value only when
 * its source status is cleared for public render, otherwise null. Use
 * this on the render path (not just in tests) so internal/pending prose
 * cannot slip through unconditionally.
 */
export function publicField<T>(status: SourceStatus, value: T): T | null {
  return isPublicFact(status) ? value : null;
}
