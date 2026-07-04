"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { subscribe } from "@/lib/errors/bus";
import {
  distinctValues,
  EMPTY_FILTERS,
  filterRecords,
  formatExport,
  formatReport,
  type DiagnosticsFilters,
} from "@/lib/errors/filters";
import { resetErrorDedupe } from "@/lib/errors/report";
import { clearRecords, listRecords } from "@/lib/errors/store";
import type { AppErrorRecord, ErrorSeverity } from "@/lib/errors/types";

const SEVERITIES: ErrorSeverity[] = ["info", "warning", "error", "critical"];

const severityText: Record<ErrorSeverity, string> = {
  info: "text-severity-info",
  warning: "text-severity-warning",
  error: "text-severity-error",
  critical: "text-severity-critical",
};

export function DiagnosticsPanel() {
  const searchParams = useSearchParams();
  const urlErrorId = searchParams.get("error");
  const [records, setRecords] = useState<AppErrorRecord[]>([]);
  const [filters, setFilters] = useState<DiagnosticsFilters>(EMPTY_FILTERS);
  const [selectedId, setSelectedId] = useState<string | null>(urlErrorId);
  const [confirmingClear, setConfirmingClear] = useState(false);
  const [copied, setCopied] = useState(false);

  // Deep link from a clicked toast (/settings?error=<id>#diagnostics):
  // when the URL param changes, adopt it as the selection. This is the
  // React "adjust state during render" pattern — no effect needed.
  const [lastUrlErrorId, setLastUrlErrorId] = useState(urlErrorId);
  if (urlErrorId !== lastUrlErrorId) {
    setLastUrlErrorId(urlErrorId);
    if (urlErrorId) setSelectedId(urlErrorId);
  }

  const reload = useCallback(() => {
    let cancelled = false;
    listRecords().then((all) => {
      if (!cancelled) setRecords(all);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Load on mount and refresh whenever a new error is recorded.
  useEffect(() => {
    const cancel = reload();
    const unsubscribe = subscribe("recordsChanged", () => {
      reload();
    });
    return () => {
      cancel();
      unsubscribe();
    };
  }, [reload]);

  const filtered = useMemo(
    () => filterRecords(records, filters),
    [records, filters],
  );
  const selected = records.find((r) => r.id === selectedId) ?? null;

  const codes = useMemo(() => distinctValues(records, "code"), [records]);
  const sources = useMemo(() => distinctValues(records, "source"), [records]);
  const routes = useMemo(() => distinctValues(records, "route"), [records]);

  async function copyReport(record: AppErrorRecord) {
    try {
      await navigator.clipboard.writeText(formatReport(record));
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard unavailable — non-critical.
    }
  }

  function exportJson() {
    const blob = new Blob([formatExport(filtered)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `xrpman-diagnostics-${new Date().toISOString().slice(0, 19).replaceAll(":", "-")}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function onClear() {
    if (!confirmingClear) {
      setConfirmingClear(true);
      return;
    }
    await clearRecords();
    // Also drop in-memory dedupe state so an identical error occurring
    // right after a clear starts a fresh record instead of aggregating
    // onto the now-deleted one.
    resetErrorDedupe();
    setConfirmingClear(false);
    setSelectedId(null);
    reload();
  }

  const selectClass =
    "rounded-md border border-xr-steel bg-xr-panel px-2 py-1.5 font-mono text-xs text-xr-text focus-visible:outline-none";

  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-bold text-xr-text">Diagnostics</h2>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={exportJson}
            disabled={filtered.length === 0}
            className="btn-secondary px-3 py-1.5 text-xs disabled:cursor-not-allowed disabled:opacity-40"
          >
            Export JSON
          </button>
          <button
            type="button"
            onClick={onClear}
            onBlur={() => setConfirmingClear(false)}
            disabled={records.length === 0}
            className={`px-3 py-1.5 text-xs disabled:cursor-not-allowed disabled:opacity-40 ${
              confirmingClear
                ? "inline-flex items-center justify-center gap-2 rounded-md border border-severity-error bg-severity-error/10 font-semibold text-severity-error"
                : "btn-secondary"
            }`}
          >
            {confirmingClear ? "Confirm clear — permanent" : "Clear logs"}
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-4 flex flex-wrap gap-2">
        <label className="flex items-center gap-2 text-xs text-xr-dim">
          Severity
          <select
            value={filters.severity}
            onChange={(e) =>
              setFilters((f) => ({
                ...f,
                severity: e.target.value as DiagnosticsFilters["severity"],
              }))
            }
            className={selectClass}
          >
            <option value="all">all</option>
            {SEVERITIES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 text-xs text-xr-dim">
          Code
          <select
            value={filters.code}
            onChange={(e) => setFilters((f) => ({ ...f, code: e.target.value }))}
            className={selectClass}
          >
            <option value="all">all</option>
            {codes.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 text-xs text-xr-dim">
          Source
          <select
            value={filters.source}
            onChange={(e) =>
              setFilters((f) => ({ ...f, source: e.target.value }))
            }
            className={selectClass}
          >
            <option value="all">all</option>
            {sources.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 text-xs text-xr-dim">
          Route
          <select
            value={filters.route}
            onChange={(e) => setFilters((f) => ({ ...f, route: e.target.value }))}
            className={selectClass}
          >
            <option value="all">all</option>
            {routes.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Log list — newest first */}
      <div className="mt-5">
        {filtered.length === 0 ? (
          <p className="rounded-md border border-dashed border-xr-line p-6 text-center text-sm text-xr-dim">
            {records.length === 0
              ? "No errors recorded. That's a good sign."
              : "No records match the current filters."}
          </p>
        ) : (
          <ul className="divide-y divide-xr-line border-t border-xr-line">
            {filtered.map((record) => (
              <li key={record.id}>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedId((id) => (id === record.id ? null : record.id))
                  }
                  aria-expanded={selectedId === record.id}
                  className={`flex w-full flex-col gap-1 px-2 py-3 text-left transition hover:bg-xr-raised ${
                    selectedId === record.id ? "bg-xr-raised" : ""
                  }`}
                >
                  <span className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                    <span
                      className={`font-semibold uppercase tracking-wider ${severityText[record.severity]}`}
                    >
                      {record.severity}
                    </span>
                    <span className="text-xr-green">{record.code}</span>
                    <span className="text-xr-dim">
                      {new Date(record.lastSeenAt).toLocaleString()}
                    </span>
                    {record.count > 1 && (
                      <span className="rounded-badge border border-xr-steel px-1.5 text-xr-mist">
                        ×{record.count}
                      </span>
                    )}
                  </span>
                  <span className="text-sm text-xr-text">
                    {record.userMessage}
                  </span>
                  <span className="font-mono text-[11px] text-xr-dim">
                    {record.source}
                    {record.route ? ` · ${record.route}` : ""}
                  </span>
                </button>

                {/* Detail panel */}
                {selectedId === record.id && selected && (
                  <div className="mx-2 mb-3 rounded-md border border-xr-steel bg-xr-black p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="hud-label">Error detail</p>
                      <button
                        type="button"
                        onClick={() => void copyReport(selected)}
                        className="btn-secondary px-3 py-1.5 text-xs"
                      >
                        {copied ? "Copied" : "Copy sanitized report"}
                      </button>
                    </div>
                    <dl className="mt-3 grid gap-x-6 gap-y-2 text-xs sm:grid-cols-2">
                      <Detail label="ID" value={selected.id} mono />
                      <Detail label="Code" value={selected.code} mono />
                      <Detail label="Severity" value={selected.severity} mono />
                      <Detail
                        label="First seen"
                        value={new Date(selected.timestamp).toLocaleString()}
                      />
                      <Detail
                        label="Last seen"
                        value={new Date(selected.lastSeenAt).toLocaleString()}
                      />
                      <Detail label="Occurrences" value={String(selected.count)} />
                      <Detail label="Source" value={selected.source} mono />
                      <Detail label="Operation" value={selected.operation} mono />
                      <Detail label="Route" value={selected.route} mono />
                      <Detail
                        label="HTTP status"
                        value={selected.status != null ? String(selected.status) : undefined}
                      />
                      <Detail
                        label="Retryable"
                        value={
                          selected.retryable == null
                            ? undefined
                            : selected.retryable
                              ? "yes"
                              : "no"
                        }
                      />
                      <Detail label="App version" value={selected.appVersion} mono />
                      <Detail label="Commit SHA" value={selected.commitSha} mono />
                      <Detail
                        label="Online"
                        value={
                          selected.online == null
                            ? undefined
                            : selected.online
                              ? "yes"
                              : "no"
                        }
                      />
                    </dl>
                    <div className="mt-3">
                      <p className="hud-label">Message</p>
                      <p className="mt-1 break-words text-xs text-xr-mist">
                        {selected.message}
                      </p>
                    </div>
                    {selected.details && (
                      <div className="mt-3">
                        <p className="hud-label">Details</p>
                        <pre className="mt-1 overflow-x-auto rounded-md bg-xr-panel p-3 text-[11px] text-xr-mist">
                          {JSON.stringify(selected.details, null, 2)}
                        </pre>
                      </div>
                    )}
                    {selected.stack && (
                      <div className="mt-3">
                        <p className="hud-label">Stack (sanitized)</p>
                        <pre className="mt-1 max-h-48 overflow-auto rounded-md bg-xr-panel p-3 text-[11px] text-xr-dim">
                          {selected.stack}
                        </pre>
                      </div>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Card>
  );
}

function Detail({
  label,
  value,
  mono = false,
}: {
  label: string;
  value?: string;
  mono?: boolean;
}) {
  if (!value) return null;
  return (
    <div>
      <dt className="text-xr-dim">{label}</dt>
      <dd className={`break-all text-xr-text ${mono ? "font-mono" : ""}`}>
        {value}
      </dd>
    </div>
  );
}
