import { describe, expect, it } from "vitest";
import { comicsSite, nftCollections } from "../media";

describe("nft collections", () => {
  it("uses unique ids", () => {
    const ids = nftCollections.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("links out over https with a marketplace and description", () => {
    for (const c of nftCollections) {
      expect(c.url, c.id).toMatch(/^https:\/\/.+/);
      expect(c.marketplace.length, c.id).toBeGreaterThan(0);
      expect(c.description.length, c.id).toBeGreaterThan(0);
    }
  });

  it("only lists owner-confirmed official collections", () => {
    for (const c of nftCollections) {
      expect(c.official, c.id).toBe(true);
    }
  });
});

describe("comics site", () => {
  it("links out over https with a label and note", () => {
    expect(comicsSite.url).toMatch(/^https:\/\/.+/);
    expect(comicsSite.label.length).toBeGreaterThan(0);
    expect(comicsSite.note.length).toBeGreaterThan(0);
  });
});
