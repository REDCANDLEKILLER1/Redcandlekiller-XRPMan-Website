import { describe, expect, it } from "vitest";
import { whitepaper } from "../whitepaper";
import { publicOnly } from "../provenance";

describe("whitepaper", () => {
  it("has unique, sequentially numbered chapters", () => {
    const ids = whitepaper.chapters.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    whitepaper.chapters.forEach((c, i) => {
      expect(c.number, c.id).toBe(i + 1);
    });
  });

  it("has no empty chapters — every chapter renders body content", () => {
    for (const chapter of whitepaper.chapters) {
      const sections = publicOnly(chapter.sections);
      expect(sections.length, `${chapter.id} has no public sections`).toBeGreaterThan(0);
      for (const section of sections) {
        expect(section.paragraphs.length, `${section.id} has no paragraphs`).toBeGreaterThan(0);
        for (const p of section.paragraphs) {
          expect(p.trim().length, `${section.id} has an empty paragraph`).toBeGreaterThan(0);
        }
      }
    }
  });

  it("carries no placeholder markers in published copy", () => {
    const marker = /lorem ipsum|to follow\b|coming soon|\bTBD\b|placeholder|pending fresh audit/i;
    for (const chapter of whitepaper.chapters) {
      expect(chapter.summary, chapter.id).not.toMatch(marker);
      for (const section of chapter.sections) {
        for (const p of section.paragraphs) {
          expect(p, section.id).not.toMatch(marker);
        }
      }
    }
  });

  it("is marked published with a non-draft version", () => {
    expect(whitepaper.status).toBe("PUBLISHED");
    expect(whitepaper.version).not.toMatch(/draft/i);
  });
});
