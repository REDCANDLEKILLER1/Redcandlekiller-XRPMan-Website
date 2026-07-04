// Error record schema per docs/ERROR_OBSERVABILITY_SPEC.md.

export type ErrorSeverity = "info" | "warning" | "error" | "critical";

export type AppErrorRecord = {
  id: string;
  code: string;
  severity: ErrorSeverity;
  timestamp: string;
  message: string;
  userMessage: string;
  source: string;
  route?: string;
  operation?: string;
  status?: number;
  retryable?: boolean;
  details?: Record<string, unknown>;
  stack?: string;
  appVersion?: string;
  commitSha?: string;
  userAgent?: string;
  online?: boolean;
  /** Number of times this deduplicated error has occurred. */
  count: number;
  /** ISO timestamp of the most recent occurrence. */
  lastSeenAt: string;
};

export interface ReportAppErrorInput {
  code: string;
  severity: ErrorSeverity;
  userMessage: string;
  source: string;
  error?: unknown;
  operation?: string;
  status?: number;
  retryable?: boolean;
  details?: Record<string, unknown>;
}

export interface ToastPayload {
  recordId: string;
  code: string;
  severity: ErrorSeverity;
  userMessage: string;
  timestamp: string;
  count: number;
}
