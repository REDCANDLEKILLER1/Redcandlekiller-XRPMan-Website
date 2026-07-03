// Runtime environment summary for diagnostics.

import { APP_VERSION } from "@/content/site";

export function getAppVersion(): string {
  return APP_VERSION;
}

export function getCommitSha(): string | undefined {
  const sha = process.env.NEXT_PUBLIC_COMMIT_SHA;
  return sha && sha.length > 0 ? sha : undefined;
}

export function getBrowserSummary(): string {
  if (typeof navigator === "undefined") return "server";
  return navigator.userAgent;
}

export function getPlatformSummary(): string {
  if (typeof navigator === "undefined") return "server";
  const nav = navigator as Navigator & {
    userAgentData?: { platform?: string };
  };
  return nav.userAgentData?.platform ?? "unknown";
}

export function isOnline(): boolean {
  if (typeof navigator === "undefined") return true;
  return navigator.onLine;
}

export function currentRoute(): string | undefined {
  if (typeof window === "undefined") return undefined;
  return window.location.pathname;
}
