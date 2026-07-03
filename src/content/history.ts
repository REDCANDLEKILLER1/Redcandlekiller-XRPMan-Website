// ─────────────────────────────────────────────────────────────
// Builder story content — sourced strictly from the planning
// docs. Do not invent personal history beyond this source.
// ─────────────────────────────────────────────────────────────

export interface StoryBeat {
  id: string;
  title: string;
  body: string;
  imageId?: string;
}

export const storyIntro = {
  title: "Carpenter by trade. Builder by obsession.",
  body: "RedCandleKiller builds from Louisiana — carpenter by trade, comic artist and music creator by passion, self-directed developer by necessity. XRPMan started as a token and grew into apps, comics, music, wallets, bots, and tools.",
} as const;

export const storyBeats: StoryBeat[] = [
  {
    id: "roots",
    title: "Louisiana roots",
    body: "The story starts with trade work — carpentry by day, art and code at night. The discipline of building physical things carries directly into building software.",
    imageId: "IMG-STORY-001",
  },
  {
    id: "launch",
    title: "The XRPMan launch",
    body: "XRPMan launched on the XRP Ledger as a token with a character, an identity, and a builder behind it. Launch details will be date-stamped after verification.",
    imageId: "IMG-STORY-004",
  },
  {
    id: "evolution",
    title: "From token to ecosystem",
    body: "The project evolved from a single token into a builder ecosystem: trading terminals, wallet tooling, monitoring systems, comics, music, and community.",
    imageId: "IMG-STORY-009",
  },
  {
    id: "philosophy",
    title: "Builder philosophy",
    body: "Ship small. Test first. Preserve rollback paths. Never overstate readiness. Separate what is live, what is experimental, and what is future direction.",
    imageId: "IMG-STORY-010",
  },
];
