"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { subscribe } from "@/lib/errors/bus";
import type { ErrorSeverity, ToastPayload } from "@/lib/errors/types";

const MAX_VISIBLE_TOASTS = 4;
const AUTO_DISMISS_MS = 8000;

const severityStyles: Record<ErrorSeverity, { border: string; text: string }> = {
  info: { border: "border-severity-info/50", text: "text-severity-info" },
  warning: { border: "border-severity-warning/50", text: "text-severity-warning" },
  error: { border: "border-severity-error/50", text: "text-severity-error" },
  critical: { border: "border-severity-critical/60", text: "text-severity-critical" },
};

/**
 * Non-blocking clickable toast stack. Clicking a toast deep-links to
 * the exact matching record in Settings → Diagnostics.
 */
export function ErrorToaster() {
  const [toasts, setToasts] = useState<ToastPayload[]>([]);
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>());
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = subscribe("toast", (toast) => {
      setToasts((prev) => {
        // Toast-storm guard: cap the visible stack, newest wins.
        const next = [...prev.filter((t) => t.recordId !== toast.recordId), toast];
        return next.slice(-MAX_VISIBLE_TOASTS);
      });
      const timer = setTimeout(() => dismiss(toast.recordId), AUTO_DISMISS_MS);
      timers.current.set(toast.recordId, timer);
    });
    const currentTimers = timers.current;
    return () => {
      unsubscribe();
      currentTimers.forEach((t) => clearTimeout(t));
      currentTimers.clear();
    };
  }, []);

  function dismiss(recordId: string) {
    setToasts((prev) => prev.filter((t) => t.recordId !== recordId));
    const timer = timers.current.get(recordId);
    if (timer) {
      clearTimeout(timer);
      timers.current.delete(recordId);
    }
  }

  function openDetails(toast: ToastPayload) {
    dismiss(toast.recordId);
    router.push(`/settings?error=${encodeURIComponent(toast.recordId)}#diagnostics`);
  }

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-label="Error notifications"
      className="fixed bottom-4 right-4 z-50 flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2"
    >
      {toasts.map((toast) => {
        const style = severityStyles[toast.severity];
        return (
          <div
            key={toast.recordId}
            role="status"
            className={`panel pointer-events-auto flex items-start gap-3 border ${style.border} p-3 shadow-glow-sm`}
          >
            <button
              type="button"
              onClick={() => openDetails(toast)}
              className="flex min-w-0 flex-1 flex-col items-start gap-1 text-left"
            >
              <span className="text-sm font-medium text-xr-text">
                {toast.userMessage}
                {toast.count > 1 && (
                  <span className="ml-2 font-mono text-xs text-xr-dim">
                    ×{toast.count}
                  </span>
                )}
              </span>
              <span className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                <span className={`uppercase tracking-wider ${style.text}`}>
                  {toast.severity}
                </span>
                <span className="text-xr-dim">{toast.code}</span>
              </span>
              <span className="text-xs font-medium text-xr-green">
                View details →
              </span>
            </button>
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => dismiss(toast.recordId)}
              className="btn-ghost -mr-1 -mt-1 p-1.5"
            >
              <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        );
      })}
    </div>
  );
}
