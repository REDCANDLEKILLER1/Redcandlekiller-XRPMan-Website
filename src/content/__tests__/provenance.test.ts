import { describe, expect, it } from "vitest";
import { storyIntro, storyTimeline } from "../history";
import {
  isPublicFact,
  publicField,
  publicOnly,
  type SourceStatus,
  type Sourced,
} from "../provenance";
import { whitepaper } from "../whitepaper";

describe("provenance guardrail", () => {
  it("only owner-confirmed and externally-verified facts are public", () => {
    expect(isPublicFact("OWNER_CONFIRMED")).toBe(true);
    expect(isPublicFact("EXTERNALLY_VERIFIED")).toBe(true);
    expect(isPublicFact("INTERNAL_CONTEXT")).toBe(false);
    expect(isPublicFact("PENDING_VERIFICATION")).toBe(false);
  });

  it("publicOnly excludes internal and pending items", () => {
    const items: (Sourced & { id: string })[] = [
      { id: "a", sourceStatus: "OWNER_CONFIRMED" },
      { id: "b", sourceStatus: "INTERNAL_CONTEXT" },
      { id: "c", sourceStatus: "EXTERNALLY_VERIFIED" },
      { id: "d", sourceStatus: "PENDING_VERIFICATION" },
    ];
    expect(publicOnly(items).map((i) => i.id)).toEqual(["a", "c"]);
  });

  it("publicField returns the value only for public statuses", () => {
    expect(publicField("OWNER_CONFIRMED", "prose")).toBe("prose");
    expect(publicField("EXTERNALLY_VERIFIED", "prose")).toBe("prose");
    // The render path calls publicField; internal/pending must be withheld.
    expect(publicField("INTERNAL_CONTEXT", "prose")).toBeNull();
    expect(publicField("PENDING_VERIFICATION", "prose")).toBeNull();
  });

  it("gates a chapter-summary-shaped value by its provenance", () => {
    // A chapter summary carrying INTERNAL_CONTEXT is not publicly renderable.
    const internal = publicField("INTERNAL_CONTEXT", "Louisiana roots...");
    expect(internal).toBeNull();
    const pending = publicField("PENDING_VERIFICATION", "unverified claim");
    expect(pending).toBeNull();
    const ok = publicField("OWNER_CONFIRMED", "public summary");
    expect(ok).toBe("public summary");
  });
});

// Everything shipped in the public content modules must be cleared for
// public render. Strings ship in the bundle even when a filter would drop
// them at render time, so internal/pending facts must not exist here at all.
describe("shipped public content is provenance-cleared", () => {
  const statuses: SourceStatus[] = [
    storyIntro.sourceStatus,
    ...storyTimeline.map((e) => e.sourceStatus),
    ...whitepaper.chapters.map((c) => c.summarySourceStatus),
    ...whitepaper.chapters.flatMap((c) => c.sections.map((s) => s.sourceStatus)),
  ];

  it("carries no INTERNAL_CONTEXT or PENDING_VERIFICATION content", () => {
    for (const s of statuses) {
      expect(isPublicFact(s)).toBe(true);
    }
  });
});

// Personal / family details are caution items and must not appear in public
// copy unless the owner explicitly confirms them for publication.
describe("public copy omits personal/family caution terms", () => {
  const publicText = [
    storyIntro.lead,
    ...storyTimeline.map((e) => e.body),
    ...whitepaper.chapters.flatMap((c) => [
      c.summary,
      ...c.sections.flatMap((s) => s.paragraphs),
    ]),
  ].join(" \n ");

  it.each([
    "father",
    "fatherhood",
    "family",
    "children",
    "kids",
    "wife",
    "husband",
    "daughter",
    "son",
  ])("does not contain the caution term %s", (term) => {
    const re = new RegExp(`\\b${term}\\b`, "i");
    expect(re.test(publicText)).toBe(false);
  });
});
