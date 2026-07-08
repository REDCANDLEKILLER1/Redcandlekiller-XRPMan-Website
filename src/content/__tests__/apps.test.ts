import { describe, expect, it } from "vitest";
import { apps, appsCategoryOrder } from "../apps";

describe("apps directory", () => {
  it("uses unique ids", () => {
    const ids = apps.map((a) => a.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("every deployment url is https", () => {
    for (const a of apps) {
      if (a.url) expect(a.url, a.id).toMatch(/^https:\/\/.+/);
    }
  });

  it("every app category is in the render order", () => {
    for (const a of apps) {
      expect(appsCategoryOrder, a.id).toContain(a.category);
    }
  });

  it("only $XRPMAN-ecosystem terminals are flagged first-party", () => {
    for (const a of apps) {
      if (a.firstParty) expect(a.category, a.id).toBe("Market");
    }
  });

  // corndex is the $CORN / CornMan terminal — a different token. It must be
  // kept out of the $XRPMAN Market/buy group and never flagged first-party,
  // and its copy must not imply it trades $XRPMAN.
  it("keeps the $CORN terminal separate from the $XRPMAN market", () => {
    const corndex = apps.find((a) => a.id === "corndex");
    expect(corndex).toBeDefined();
    expect(corndex!.category).toBe("CornMan");
    expect(corndex!.firstParty).toBeFalsy();
    expect(corndex!.summary).toMatch(/\$CORN/);
    expect(corndex!.summary).toMatch(/not \$XRPMAN|not a way to buy \$XRPMAN/i);

    const market = apps.filter((a) => a.category === "Market").map((a) => a.id);
    expect(market).not.toContain("corndex");
  });
});
