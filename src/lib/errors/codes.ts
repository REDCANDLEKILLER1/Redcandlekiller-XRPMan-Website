// Stable error code namespaces per docs/ERROR_OBSERVABILITY_SPEC.md.
// Codes are `XRPMAN-<NAMESPACE>-<NNN>` and must stay stable once
// shipped — diagnostics filters and user reports reference them.

export const ERROR_NAMESPACES = [
  "NAV",
  "MEDIA",
  "MARKET",
  "TOKEN",
  "API",
  "NET",
  "SETTINGS",
  "ASSET",
  "WHITEPAPER",
  "UNKNOWN",
] as const;

export type ErrorNamespace = (typeof ERROR_NAMESPACES)[number];

export const ErrorCodes = {
  /** Uncaught window "error" events. */
  UNCAUGHT: "XRPMAN-UNKNOWN-001",
  /** Unhandled promise rejections. */
  UNHANDLED_REJECTION: "XRPMAN-UNKNOWN-002",
  /** React error boundary catches. */
  RENDER_BOUNDARY: "XRPMAN-UNKNOWN-003",
  /** Diagnostics storage failures (report-only, never toast-loops). */
  SETTINGS_STORAGE: "XRPMAN-SETTINGS-001",
  /** Important asset failed to load. */
  ASSET_LOAD: "XRPMAN-ASSET-001",
  /** Development-only test trigger. */
  DEV_TEST: "XRPMAN-SETTINGS-999",
} as const;

const CODE_PATTERN = /^XRPMAN-[A-Z]+-\d{3}$/;

export function isValidErrorCode(code: string): boolean {
  if (!CODE_PATTERN.test(code)) return false;
  const namespace = code.split("-")[1];
  return (ERROR_NAMESPACES as readonly string[]).includes(namespace);
}
