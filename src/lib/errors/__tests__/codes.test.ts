import { describe, expect, it } from "vitest";
import { ErrorCodes, isValidErrorCode } from "../codes";

describe("error codes", () => {
  it("accepts all predefined codes", () => {
    for (const code of Object.values(ErrorCodes)) {
      expect(isValidErrorCode(code)).toBe(true);
    }
  });

  it("accepts well-formed namespace codes", () => {
    expect(isValidErrorCode("XRPMAN-MARKET-001")).toBe(true);
    expect(isValidErrorCode("XRPMAN-WHITEPAPER-042")).toBe(true);
  });

  it("rejects unknown namespaces and malformed codes", () => {
    expect(isValidErrorCode("XRPMAN-BOGUS-001")).toBe(false);
    expect(isValidErrorCode("XRPMAN-NET-1")).toBe(false);
    expect(isValidErrorCode("OTHER-NET-001")).toBe(false);
    expect(isValidErrorCode("")).toBe(false);
  });
});
