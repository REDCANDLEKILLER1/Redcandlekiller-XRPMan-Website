"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { Card } from "@/components/ui/Card";
import {
  getAppVersion,
  getBrowserSummary,
  getCommitSha,
  getPlatformSummary,
} from "@/lib/env";
import { DevErrorTrigger } from "./DevErrorTrigger";
import { DiagnosticsPanel } from "./DiagnosticsPanel";

const emptySubscribe = () => () => {};

function subscribeOnline(callback: () => void) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

export function SettingsClient() {
  const pathname = usePathname();
  // Hydration-safe: false during SSR, true once mounted on the client.
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const online = useSyncExternalStore(
    subscribeOnline,
    () => navigator.onLine,
    () => true,
  );

  return (
    <div className="space-y-10">
      {/* Environment summary */}
      <Card>
        <h2 className="text-base font-bold text-xr-text">Environment</h2>
        <dl className="mt-4 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="hud-label">App version</dt>
            <dd className="mt-1 font-mono text-xr-text">{getAppVersion()}</dd>
          </div>
          <div>
            <dt className="hud-label">Commit SHA</dt>
            <dd className="mt-1 break-all font-mono text-xr-text">
              {getCommitSha() ?? "unavailable"}
            </dd>
          </div>
          <div>
            <dt className="hud-label">Current route</dt>
            <dd className="mt-1 font-mono text-xr-text">{pathname}</dd>
          </div>
          <div>
            <dt className="hud-label">Connection</dt>
            <dd className="mt-1 font-mono">
              {!mounted ? (
                <span className="text-xr-dim">checking…</span>
              ) : online ? (
                <span className="text-xr-green">online</span>
              ) : (
                <span className="text-severity-warning">offline</span>
              )}
            </dd>
          </div>
          <div>
            <dt className="hud-label">Platform</dt>
            <dd className="mt-1 font-mono text-xr-text">
              {mounted ? getPlatformSummary() : "…"}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="hud-label">Browser</dt>
            <dd className="mt-1 break-all font-mono text-xs text-xr-mist">
              {mounted ? getBrowserSummary() : "…"}
            </dd>
          </div>
        </dl>
      </Card>

      {/* Preferences — Phase 0 placeholder */}
      <Card>
        <h2 className="text-base font-bold text-xr-text">Preferences</h2>
        <p className="mt-2 text-sm text-xr-mist">
          Theme, motion, and sound preferences arrive in a later phase. The
          site already honors your operating system&apos;s reduced-motion
          setting.
        </p>
      </Card>

      {/* Diagnostics */}
      <div id="diagnostics" className="scroll-mt-24">
        <DiagnosticsPanel />
      </div>

      <DevErrorTrigger />

      <p className="text-xs text-xr-dim">
        Privacy: error records are sanitized and stored only in this
        browser&apos;s local storage (IndexedDB). No telemetry is sent
        anywhere. Clearing the log removes the data permanently.
      </p>
    </div>
  );
}
