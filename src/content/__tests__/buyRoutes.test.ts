import { describe, expect, it } from "vitest";
import { buyRoutes } from "../buyRoutes";

describe("buy routes", () => {
  it("uses unique ids and https urls", () => {
    const ids = buyRoutes.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const r of buyRoutes) {
      expect(r.url, r.id).toMatch(/^https:\/\/.+/);
    }
  });

  it("keeps the two first-party terminals labeled FIRST_PARTY", () => {
    const first = buyRoutes.filter((r) => r.party === "FIRST_PARTY").map((r) => r.id);
    expect(first).toEqual(["dexrpl", "xrpldex"]);
  });

  it("labels every external marketplace THIRD_PARTY (never first-party)", () => {
    const thirdParty = buyRoutes.filter((r) => r.party === "THIRD_PARTY");
    expect(thirdParty.length).toBeGreaterThan(0);
    for (const r of thirdParty) {
      expect(r.name, r.id).not.toMatch(/dexrpl|xrpldex/);
    }
  });

  it("only lists verified routes", () => {
    for (const r of buyRoutes) expect(r.verified, r.id).toBe(true);
  });

  // Every third-party route must point at the real token — i.e. carry the
  // verified issuer address so it can't quietly link to an impersonator.
  it("third-party routes reference the verified issuer", () => {
    const ISSUER = "rpCB8upQziQR6P5YbHnZZAqqTMePQ8pCTR";
    for (const r of buyRoutes.filter((r) => r.party === "THIRD_PARTY")) {
      expect(r.url, r.id).toContain(ISSUER);
    }
  });
});
