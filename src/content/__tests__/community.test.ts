import { describe, expect, it } from "vitest";
import { communityChannels, partners } from "../community";

describe("community channels", () => {
  it("uses unique ids", () => {
    const ids = communityChannels.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("wired channels use https urls; unwired stay null", () => {
    for (const c of communityChannels) {
      if (c.url !== null) expect(c.url, c.id).toMatch(/^https:\/\/.+/);
    }
  });

  it("publishes the official X and Telegram channels", () => {
    const x = communityChannels.find((c) => c.id === "x");
    const tg = communityChannels.find((c) => c.id === "telegram");
    expect(x?.url).toMatch(/^https:\/\/x\.com\//);
    expect(tg?.url).toMatch(/^https:\/\/t\.me\//);
  });
});

describe("partners", () => {
  it("uses unique ids, https urls, and a hosted logo", () => {
    const ids = partners.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const c of partners) {
      expect(c.url, c.id).toMatch(/^https:\/\/.+/);
      expect(c.logo, c.id).toMatch(/^\/assets\/images\/.+\.webp$/);
      expect(c.description.length, c.id).toBeGreaterThan(0);
    }
  });
});
