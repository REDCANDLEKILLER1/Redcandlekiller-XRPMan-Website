import { describe, expect, it } from "vitest";
import {
  distinctValues,
  EMPTY_FILTERS,
  filterRecords,
  formatExport,
  formatReport,
} from "../filters";
import type { AppErrorRecord } from "../types";

function record(overrides: Partial<AppErrorRecord>): AppErrorRecord {
  return {
    id: "id-1",
    code: "XRPMAN-NET-001",
    severity: "error",
    timestamp: "2026-07-03T00:00:00.000Z",
    message: "boom",
    userMessage: "Something failed",
    source: "test",
    count: 1,
    lastSeenAt: "2026-07-03T00:00:00.000Z",
    ...overrides,
  };
}

const records: AppErrorRecord[] = [
  record({ id: "1", severity: "error", code: "XRPMAN-NET-001", source: "fetch", route: "/" }),
  record({ id: "2", severity: "warning", code: "XRPMAN-ASSET-001", source: "image", route: "/token" }),
  record({ id: "3", severity: "error", code: "XRPMAN-NET-001", source: "fetch", route: "/token" }),
];

describe("filterRecords", () => {
  it("passes everything through with empty filters", () => {
    expect(filterRecords(records, EMPTY_FILTERS)).toHaveLength(3);
  });

  it("filters by severity", () => {
    const out = filterRecords(records, { ...EMPTY_FILTERS, severity: "warning" });
    expect(out.map((r) => r.id)).toEqual(["2"]);
  });

  it("filters by code", () => {
    const out = filterRecords(records, { ...EMPTY_FILTERS, code: "XRPMAN-NET-001" });
    expect(out.map((r) => r.id)).toEqual(["1", "3"]);
  });

  it("filters by source and route together", () => {
    const out = filterRecords(records, {
      ...EMPTY_FILTERS,
      source: "fetch",
      route: "/token",
    });
    expect(out.map((r) => r.id)).toEqual(["3"]);
  });
});

describe("distinctValues", () => {
  it("returns sorted unique codes", () => {
    expect(distinctValues(records, "code")).toEqual([
      "XRPMAN-ASSET-001",
      "XRPMAN-NET-001",
    ]);
  });

  it("skips undefined values", () => {
    const withMissing = [...records, record({ id: "4", route: undefined })];
    expect(distinctValues(withMissing, "route")).toEqual(["/", "/token"]);
  });
});

describe("report formatting", () => {
  it("formats a single record as pretty JSON", () => {
    const out = formatReport(records[0]);
    expect(JSON.parse(out).id).toBe("1");
  });

  it("wraps exports with metadata", () => {
    const parsed = JSON.parse(formatExport(records));
    expect(parsed.recordCount).toBe(3);
    expect(parsed.records).toHaveLength(3);
    expect(parsed.exportedAt).toBeTruthy();
  });
});
