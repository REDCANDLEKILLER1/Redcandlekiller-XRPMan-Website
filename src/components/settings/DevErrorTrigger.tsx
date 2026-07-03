"use client";

import { Card } from "@/components/ui/Card";
import { ErrorCodes, reportAppError } from "@/lib/errors";

/**
 * DEVELOPMENT-ONLY test triggers proving the full flow:
 * trigger error → toast → click → exact diagnostics entry.
 * `process.env.NODE_ENV` is inlined at build time, so this component
 * renders nothing (and its handlers are unreachable) in production.
 */
export function DevErrorTrigger() {
  if (process.env.NODE_ENV !== "development") return null;

  return (
    <Card className="border-severity-warning/40">
      <h2 className="text-base font-bold text-severity-warning">
        Dev test triggers
      </h2>
      <p className="mt-1 text-xs text-xr-dim">
        Development build only — never shipped to production.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          className="btn-secondary px-3 py-1.5 text-xs"
          onClick={() =>
            void reportAppError({
              code: ErrorCodes.DEV_TEST,
              severity: "info",
              userMessage: "Test info event from the dev trigger.",
              source: "dev.trigger",
              operation: "test-info",
            })
          }
        >
          Trigger info
        </button>
        <button
          type="button"
          className="btn-secondary px-3 py-1.5 text-xs"
          onClick={() =>
            void reportAppError({
              code: ErrorCodes.DEV_TEST,
              severity: "warning",
              userMessage: "Test warning from the dev trigger.",
              source: "dev.trigger",
              operation: "test-warning",
            })
          }
        >
          Trigger warning
        </button>
        <button
          type="button"
          className="btn-secondary px-3 py-1.5 text-xs"
          onClick={() =>
            void reportAppError({
              code: ErrorCodes.DEV_TEST,
              severity: "error",
              userMessage: "Test handled error from the dev trigger.",
              source: "dev.trigger",
              operation: "test-error",
              error: new Error(
                "Simulated failure — secret=abc123 should be redacted",
              ),
              details: {
                apiKey: "should-be-redacted",
                context: "dev-only fixture",
              },
            })
          }
        >
          Trigger error (with redaction fixture)
        </button>
        <button
          type="button"
          className="btn-secondary px-3 py-1.5 text-xs"
          onClick={() => {
            // Exercises the global unhandledrejection capture path.
            void Promise.reject(
              new Error("Simulated unhandled promise rejection"),
            );
          }}
        >
          Trigger unhandled rejection
        </button>
      </div>
    </Card>
  );
}
