import { describe, expect, it } from "vitest";
import { storyIntro, storyTimeline } from "../history";
import {
  isPublicFact,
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
});

// Everything shipped in the public content modules must be cleared for
// public render. Strings ship in the bundle even when a filter would drop
// them at render time, so internal/pending facts must not exist here at all.
describe("shipped public content is provenance-cleared", () => {
  const statuses: SourceStatus[] = [
    storyIntro.sourceStatus,
    ...storyTimeline.map((e) => e.sourceStatus),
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
