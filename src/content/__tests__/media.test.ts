import { describe, expect, it } from "vitest";
import { comicsSite, musicTracks, nftCollections, videosChannel } from "../media";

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

describe("music tracks", () => {
  it("uses unique ids", () => {
    const ids = musicTracks.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("hosts each track under /assets/audio with a title, artist, and mime type", () => {
    for (const t of musicTracks) {
      expect(t.src, t.id).toMatch(/^\/assets\/audio\/.+/);
      expect(t.title.length, t.id).toBeGreaterThan(0);
      expect(t.artist.length, t.id).toBeGreaterThan(0);
      expect(t.type, t.id).toMatch(/^audio\//);
    }
  });
});

describe("videos channel", () => {
  it("links out over https with a label and note", () => {
    expect(videosChannel.url).toMatch(/^https:\/\/.+/);
    expect(videosChannel.label.length).toBeGreaterThan(0);
    expect(videosChannel.note.length).toBeGreaterThan(0);
  });

  it("uses the clean channel url with no share-tracking params", () => {
    expect(videosChannel.url).not.toContain("?si=");
    expect(videosChannel.url).not.toContain("&si=");
  });
});
