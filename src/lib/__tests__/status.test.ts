import { describe, expect, it } from "vitest";
import { isProjectStatus, PROJECT_STATUSES, statusStyles } from "../status";

// The taxonomy is LOCKED — exact members, exact spelling.
describe("status taxonomy", () => {
  it("contains exactly the locked states in order", () => {
    expect(PROJECT_STATUSES).toEqual([
      "LIVE",
      "BETA",
      "TESTNET",
      "ACTIVE BUILD",
      "EXPERIMENT",
      "FUTURE OPTION",
      "ARCHIVED",
    ]);
  });

  it("validates membership", () => {
    expect(isProjectStatus("LIVE")).toBe(true);
    expect(isProjectStatus("ACTIVE BUILD")).toBe(true);
    expect(isProjectStatus("available")).toBe(false);
    expect(isProjectStatus("Live")).toBe(false);
  });

  it("has badge styling for every state", () => {
    for (const status of PROJECT_STATUSES) {
      expect(statusStyles[status]).toBeTruthy();
    }
  });
});
