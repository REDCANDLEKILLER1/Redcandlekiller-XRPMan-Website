"use client";

import { useEffect } from "react";
import { installGlobalErrorCapture } from "@/lib/errors/capture";

/** Mounts window error + unhandled rejection capture once. */
export function GlobalErrorCapture() {
  useEffect(() => {
    installGlobalErrorCapture();
  }, []);
  return null;
}
