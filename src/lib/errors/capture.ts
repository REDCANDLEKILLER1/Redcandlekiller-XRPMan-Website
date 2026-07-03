// Global capture: window "error" events and unhandled promise
// rejections feed the same pipeline as handled errors. Dedup in
// reportAppError prevents storms from repeating failures.

import { ErrorCodes } from "./codes";
import { reportAppError } from "./report";

let installed = false;

export function installGlobalErrorCapture(): void {
  if (installed || typeof window === "undefined") return;
  installed = true;

  window.addEventListener("error", (event) => {
    void reportAppError({
      code: ErrorCodes.UNCAUGHT,
      severity: "error",
      userMessage: "Something went wrong on this page.",
      source: "window.error",
      operation: "uncaught",
      error: event.error ?? event.message,
    });
  });

  window.addEventListener("unhandledrejection", (event) => {
    void reportAppError({
      code: ErrorCodes.UNHANDLED_REJECTION,
      severity: "error",
      userMessage: "A background task failed unexpectedly.",
      source: "window.unhandledrejection",
      operation: "unhandled-rejection",
      error: event.reason,
    });
  });
}
