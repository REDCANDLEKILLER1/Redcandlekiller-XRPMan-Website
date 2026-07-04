// @vitest-environment jsdom
import "fake-indexeddb/auto";
import { beforeEach, describe, expect, it } from "vitest";
import { subscribe } from "../bus";
import { reportAppError, resetErrorDedupe } from "../report";
import { clearRecords, listRecords } from "../store";

// These exercise the full reportAppError pipeline (dedupe → persist →
// toast) against a real IndexedDB (fake-indexeddb) in a DOM env.
describe("reportAppError dedupe robustness", () => {
  beforeEach(async () => {
    resetErrorDedupe();
    await clearRecords();
  });

  it("aggregates a genuine duplicate onto the existing record (no new toast)", async () => {
    const toasts: string[] = [];
    const unsub = subscribe("toast", (t) => toasts.push(t.recordId));

    const first = await reportAppError({
      code: "XRPMAN-API-002",
      severity: "error",
      userMessage: "market data failed",
      source: "test",
      operation: "fetch",
    });
    const second = await reportAppError({
      code: "XRPMAN-API-002",
      severity: "error",
      userMessage: "market data failed",
      source: "test",
      operation: "fetch",
    });

    expect(first?.id).toBeTruthy();
    expect(second?.id).toBe(first?.id); // same record
    expect(second?.count).toBe(2); // occurrence bumped
    expect(await listRecords()).toHaveLength(1);
    expect(toasts).toHaveLength(1); // only the first toasts (noise control)
    unsub();
  });

  // The blocking defect: clearing logs deletes the persisted record but
  // the in-memory dedupe reference could still point at it. A same-code
  // repeat inside the window must NOT be swallowed.
  it("does not swallow a repeat whose dedupe target was cleared mid-window", async () => {
    const toasts: string[] = [];
    const unsub = subscribe("toast", (t) => toasts.push(t.recordId));

    const first = await reportAppError({
      code: "XRPMAN-API-001",
      severity: "error",
      userMessage: "request failed",
      source: "test",
      operation: "op",
    });
    expect(first).toBeTruthy();
    expect(toasts).toHaveLength(1);
    expect(await listRecords()).toHaveLength(1);

    // Simulate a Clear Logs that deletes records WITHOUT resetting the
    // in-memory tracker (the worst case the fallback must survive).
    await clearRecords();
    expect(await listRecords()).toHaveLength(0);

    // Same code + operation, well inside the 30s dedupe window.
    const second = await reportAppError({
      code: "XRPMAN-API-001",
      severity: "error",
      userMessage: "request failed",
      source: "test",
      operation: "op",
    });

    expect(second).toBeTruthy(); // not swallowed
    expect(second?.count).toBe(1); // a brand-new record, not a bump
    expect(second?.id).not.toBe(first?.id);
    expect(toasts).toHaveLength(2); // a new clickable toast was emitted
    expect(await listRecords()).toHaveLength(1); // persisted again
    unsub();
  });
});
