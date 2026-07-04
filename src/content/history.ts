// ─────────────────────────────────────────────────────────────
// Builder story — sourced from the planning docs and owner-provided
// facts. Grounded, first-person-adjacent tone. Do not mythologize
// or fabricate detail beyond this source.
// ─────────────────────────────────────────────────────────────

export const storyIntro = {
  eyebrow: "The builder behind XRPMan",
  title: "Carpenter by trade. Builder by obsession.",
  lead: "RedCandleKiller builds from Louisiana — a carpenter by trade, an artist, musician, and comic creator by passion, a self-directed developer by necessity, and a father through all of it. XRPMan started as a token on January 21, 2025 and grew into apps, media, comics, music, wallets, monitoring, games, and tools.",
} as const;

export interface StoryEra {
  id: string;
  /** Short marker shown on the timeline rail. */
  marker: string;
  title: string;
  body: string;
  imageId?: string;
}

// Chronology is deliberately coarse. Only the launch date is a hard
// date; everything else is described as a progression, not a claim of
// specific milestones on specific days.
export const storyTimeline: StoryEra[] = [
  {
    id: "roots",
    marker: "Roots",
    title: "Louisiana roots",
    body: "The story starts with trade work in Louisiana. Carpentry teaches the discipline that carries into everything else: measure carefully, build square, and stand behind what you make. Art, music, and comics were always running alongside the trade — not as a career plan, just as the way the days got filled.",
    imageId: "IMG-STORY-001",
  },
  {
    id: "maker",
    marker: "Maker",
    title: "Artist, musician, comic creator",
    body: "Before any of it touched a ledger, the work was creative: drawing, writing, making music, and building a comic universe. That creative output is not a side project bolted onto a token — it is the origin, and it still sets the tone for the XRPMan identity.",
  },
  {
    id: "launch",
    marker: "Jan 21, 2025",
    title: "XRPMan launches on the XRP Ledger",
    body: "On January 21, 2025, XRPMan launched as a token on the XRP Ledger — a character, an identity, and a builder behind it. The token gave the creative universe a home and a reason to build real software around it.",
    imageId: "IMG-STORY-004",
  },
  {
    id: "evolution",
    marker: "Build",
    title: "From token to ecosystem",
    body: "What began as a single token grew into a wider effort: trading terminals, wallet and multiwallet work, transaction monitoring, an NFT player, comics, music, game work, and smaller tools. Each piece is treated as its own product with its own honest status — not folded into one vague promise.",
    imageId: "IMG-STORY-009",
  },
  {
    id: "night",
    marker: "Nights",
    title: "Built at night",
    body: "Most of this gets built at night, around trade work and family. That reality shapes the roadmap: ship small, keep what works, and never overstate how finished something is. The builder-at-night pace is a feature of the story, not an excuse in it.",
  },
  {
    id: "community",
    marker: "Now",
    title: "RedCandleKiller and XRPMan today",
    body: "Today XRPMan is a builder-led ecosystem carried by a community of testers, collaborators, and creators. RedCandleKiller and XRPMan are two sides of the same identity: the person who builds, and the character the work is built around.",
    imageId: "IMG-STORY-010",
  },
];

export const storyValues = {
  title: "How the work gets made",
  items: [
    "Ship small and keep rollback paths.",
    "Separate what is live, testnet, experimental, and future.",
    "Keep wallet safety explicit — never ask for seeds or keys.",
    "Prefer useful interfaces over hype.",
    "Say plainly what is unverified.",
  ],
} as const;
