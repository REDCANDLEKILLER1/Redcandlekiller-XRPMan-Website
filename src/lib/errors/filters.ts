// Pure filtering helpers for the diagnostics panel — kept out of the
// component so they are unit-testable.

import type { AppErrorRecord, ErrorSeverity } from "./types";

export interface DiagnosticsFilters {
  severity: ErrorSeverity | "all";
  code: string | "all";
  source: string | "all";
  route: string | "all";
}

export const EMPTY_FILTERS: DiagnosticsFilters = {
  severity: "all",
  code: "all",
  source: "all",
  route: "all",
};

export function filterRecords(
  records: AppErrorRecord[],
  filters: DiagnosticsFilters,
): AppErrorRecord[] {
  return records.filter((record) => {
    if (filters.severity !== "all" && record.severity !== filters.severity) {
      return false;
    }
    if (filters.code !== "all" && record.code !== filters.code) return false;
    if (filters.source !== "all" && record.source !== filters.source) {
      return false;
    }
    if (filters.route !== "all" && record.route !== filters.route) return false;
    return true;
  });
}

export function distinctValues(
  records: AppErrorRecord[],
  key: "code" | "source" | "route",
): string[] {
  const values = new Set<string>();
  for (const record of records) {
    const value = record[key];
    if (value) values.add(value);
  }
  return [...values].sort();
}

/** Sanitized single-record report used for the Copy action. */
export function formatReport(record: AppErrorRecord): string {
  return JSON.stringify(record, null, 2);
}

/** Sanitized JSON export payload for the filtered set. */
export function formatExport(records: AppErrorRecord[]): string {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      recordCount: records.length,
      records,
    },
    null,
    2,
  );
}
