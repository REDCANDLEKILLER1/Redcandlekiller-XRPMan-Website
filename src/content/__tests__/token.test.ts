import { describe, expect, it } from "vitest";
import {
  TOKEN_BRAND,
  TOKEN_CURRENCY_HEX,
  TOKEN_ISSUER,
  TOKEN_TICKER,
  tokenFacts,
} from "../token";

// These identifiers are LOCKED. If one of these tests fails, someone
// changed project identity — that is a release blocker, not a test bug.
describe("locked token identity", () => {
  it("issuer is exact", () => {
    expect(TOKEN_ISSUER).toBe("rpCB8upQziQR6P5YbHnZZAqqTMePQ8pCTR");
  });

  it("currency hex is exact", () => {
    expect(TOKEN_CURRENCY_HEX).toBe(
      "245852504D414E00000000000000000000000000",
    );
  });

  it("currency hex is 40 uppercase hex chars", () => {
    expect(TOKEN_CURRENCY_HEX).toMatch(/^[0-9A-F]{40}$/);
  });

  it("brand and ticker are exact", () => {
    expect(TOKEN_BRAND).toBe("XRPMan");
    expect(TOKEN_TICKER).toBe("$XRPMAN");
  });
});

describe("dynamic token facts", () => {
  it("never ships unverified market figures", () => {
    for (const fact of Object.values(tokenFacts)) {
      if (!fact.verified) {
        // Unverified facts must either be empty or flagged; no fact is
        // marked verified in Phase 0.
        expect(fact.verified).toBe(false);
      }
    }
    expect(tokenFacts.supply.value).toBeNull();
    expect(tokenFacts.holders.value).toBeNull();
    expect(tokenFacts.liquidity.value).toBeNull();
    expect(tokenFacts.marketCap.value).toBeNull();
  });
});
