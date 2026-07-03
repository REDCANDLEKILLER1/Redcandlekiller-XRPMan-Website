import { describe, expect, it } from "vitest";
import {
  DEDUPE_WINDOW_MS,
  DedupeTracker,
  dedupeKey,
  isDuplicate,
} from "../dedupe";

describe("dedupeKey", () => {
  it("combines code and operation", () => {
    expect(dedupeKey("XRPMAN-NET-001", "fetch-price")).toBe(
      "XRPMAN-NET-001::fetch-price",
    );
  });

  it("treats missing operation as empty", () => {
    expect(dedupeKey("XRPMAN-NET-001")).toBe("XRPMAN-NET-001::");
  });
});

describe("isDuplicate", () => {
  const key = "XRPMAN-NET-001::fetch";

  it("is false with no previous entry", () => {
    expect(isDuplicate(undefined, key, 1000)).toBe(false);
  });

  it("is true inside the window for the same key", () => {
    expect(
      isDuplicate({ key, lastSeenAtMs: 1000 }, key, 1000 + DEDUPE_WINDOW_MS),
    ).toBe(true);
  });

  it("is false after the window elapses", () => {
    expect(
      isDuplicate(
        { key, lastSeenAtMs: 1000 },
        key,
        1000 + DEDUPE_WINDOW_MS + 1,
      ),
    ).toBe(false);
  });

  it("is false for a different key", () => {
    expect(
      isDuplicate({ key: "other::op", lastSeenAtMs: 1000 }, key, 1500),
    ).toBe(false);
  });
});

describe("DedupeTracker", () => {
  it("returns null for first occurrence, existing id for repeats in window", () => {
    const tracker = new DedupeTracker();
    expect(tracker.check("k", "rec-1", 0)).toBeNull();
    expect(tracker.check("k", "rec-2", 10_000)).toBe("rec-1");
    expect(tracker.check("k", "rec-3", 20_000)).toBe("rec-1");
  });

  it("starts a new record after the window closes", () => {
    const tracker = new DedupeTracker();
    tracker.check("k", "rec-1", 0);
    // Repeat keeps the window sliding from the last occurrence.
    tracker.check("k", "rec-2", 10_000);
    expect(tracker.check("k", "rec-4", 10_000 + DEDUPE_WINDOW_MS + 1)).toBeNull();
  });

  it("tracks different keys independently", () => {
    const tracker = new DedupeTracker();
    tracker.check("a", "rec-a", 0);
    expect(tracker.check("b", "rec-b", 1)).toBeNull();
  });
});
