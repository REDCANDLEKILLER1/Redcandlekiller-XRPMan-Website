"use client";

import { useEffect } from "react";
import { ErrorCodes, reportAppError } from "@/lib/errors";

export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    void reportAppError({
      code: ErrorCodes.RENDER_BOUNDARY,
      severity: "critical",
      userMessage: "This page failed to render.",
      source: "react.error-boundary",
      operation: "route-render",
      error,
      details: error.digest ? { digest: error.digest } : undefined,
    });
  }, [error]);

  return (
    <div className="container-site flex min-h-[50vh] flex-col items-center justify-center gap-4 py-20 text-center">
      <p className="hud-label">Render failure</p>
      <h1 className="text-2xl font-bold text-xr-text">
        This page hit an unexpected error.
      </h1>
      <p className="max-w-md text-sm text-xr-mist">
        The error was recorded locally. You can review it in Settings →
        Diagnostics, or try again.
      </p>
      <div className="flex gap-3">
        <button type="button" onClick={reset} className="btn-primary">
          Try again
        </button>
        <a href="/settings#diagnostics" className="btn-secondary">
          Open diagnostics
        </a>
      </div>
    </div>
  );
}
