// ─────────────────────────────────────────────────────────────
// Typed whitepaper schema + Phase 0 chapter scaffolding.
// The final whitepaper text is NOT written yet — chapter bodies
// below are structural summaries from docs/WHITEPAPER_PLAN.md.
// ─────────────────────────────────────────────────────────────

/** Maturity labels — LOCKED wording per the Phase 0 brief. */
export const WHITEPAPER_LABELS = [
  "CURRENT",
  "IN BUILD",
  "FUTURE DIRECTION",
] as const;

export type WhitepaperLabel = (typeof WHITEPAPER_LABELS)[number];

export interface WhitepaperChangelogEntry {
  version: string;
  date: string;
  notes: string;
}

export interface WhitepaperSection {
  /** Stable anchor id for deep links, e.g. "token-identity". */
  id: string;
  heading: string;
  label?: WhitepaperLabel;
  paragraphs: string[];
}

export interface WhitepaperChapter {
  /** Stable anchor id for deep links. */
  id: string;
  number: number;
  title: string;
  label?: WhitepaperLabel;
  summary: string;
  sections: WhitepaperSection[];
}

export interface WhitepaperDocument {
  title: string;
  subtitle: string;
  version: string;
  /** ISO date the current version was published. */
  publishedDate: string;
  /** ISO date of the last revision. */
  updatedDate: string;
  /** Facts are stated as of this date. */
  currentStateCutoff: string;
  status: "DRAFT" | "PUBLISHED";
  changelog: WhitepaperChangelogEntry[];
  chapters: WhitepaperChapter[];
}

export const whitepaper: WhitepaperDocument = {
  title: "XRPMan: From Token to Builder Ecosystem",
  subtitle:
    "A RedCandleKiller roadmap for tools, media, community, and utility on the XRP Ledger",
  version: "v0.0.1-structure",
  publishedDate: "2026-07-03",
  updatedDate: "2026-07-03",
  currentStateCutoff: "2026-07-03",
  status: "DRAFT",
  changelog: [
    {
      version: "v0.0.1-structure",
      date: "2026-07-03",
      notes:
        "Phase 0 structural scaffold: chapter architecture, anchors, and labels. No final content yet.",
    },
  ],
  chapters: [
    {
      id: "executive-summary",
      number: 1,
      title: "Executive Summary",
      label: "CURRENT",
      summary:
        "XRPMan as the center of a broader creator-builder effort: XRPL token utility, software tools, wallet and trading interfaces, intelligence systems, comics, music, games, and community.",
      sections: [],
    },
    {
      id: "builder-story",
      number: 2,
      title: "The Founder / Builder Story",
      label: "CURRENT",
      summary:
        "Louisiana roots, carpenter by trade, comic artist and music creator by passion, self-directed developer — the path from trade work to XRPL builder. Facts verified before publication.",
      sections: [],
    },
    {
      id: "why-xrpman",
      number: 3,
      title: "Why XRPMan Exists",
      label: "CURRENT",
      summary:
        "Builder independence, community participation, creative IP tied to real output, usable XRPL tools, and transparency about what is live versus future-facing.",
      sections: [],
    },
    {
      id: "token-identity",
      number: 4,
      title: "Token Identity and Verification",
      label: "CURRENT",
      summary:
        "Locked identifiers, official first-party links, verified buy routes, anti-impersonation guidance, and XRPL issuer/currency identity. Verified facts only.",
      sections: [],
    },
    {
      id: "ecosystem-today",
      number: 5,
      title: "The Ecosystem Today",
      label: "IN BUILD",
      summary:
        "Every system classified with the locked status taxonomy: LIVE, BETA, TESTNET, ACTIVE BUILD, EXPERIMENT, FUTURE OPTION, ARCHIVED.",
      sections: [],
    },
    {
      id: "product-philosophy",
      number: 6,
      title: "Product Philosophy",
      label: "CURRENT",
      summary:
        "Ship small, test first, preserve rollback paths, keep wallet safety explicit, and never overstate readiness.",
      sections: [],
    },
    {
      id: "creative-ip",
      number: 7,
      title: "Creative IP Layer",
      label: "IN BUILD",
      summary:
        "Comics, characters, music, NFTs, and visual storytelling as part of the identity and distribution system — not side projects.",
      sections: [],
    },
    {
      id: "intelligence-layer",
      number: 8,
      title: "Intelligence and Monitoring Layer",
      label: "IN BUILD",
      summary:
        "Wallet monitoring, transaction intelligence, entity discovery, and explainable alerts. ShadowWatch described strictly by verified capability.",
      sections: [],
    },
    {
      id: "wallet-layer",
      number: 9,
      title: "Wallet and Access Layer",
      label: "IN BUILD",
      summary:
        "Multiwallet access, watch-only views, and safe network separation. No custody or signing claims unless verified.",
      sections: [],
    },
    {
      id: "market-tooling",
      number: 10,
      title: "Trading and Market Tooling Layer",
      label: "IN BUILD",
      summary:
        "First-party token terminal, DEX access, AMM visibility, and research tooling. Automated trading claims stay aligned to actual state.",
      sections: [],
    },
    {
      id: "community-layer",
      number: 11,
      title: "Community Layer",
      label: "CURRENT",
      summary:
        "Telegram, X community, recurring shows, collaborators, and community education.",
      sections: [],
    },
    {
      id: "economic-model",
      number: 12,
      title: "Economic Model",
      label: "FUTURE DIRECTION",
      summary:
        "Drafted only after a fresh factual audit. No promises of appreciation, returns, guaranteed liquidity, or passive yield.",
      sections: [],
    },
    {
      id: "roadmap",
      number: 13,
      title: "Roadmap",
      label: "FUTURE DIRECTION",
      summary:
        "Capability-based horizons, not price-based promises. Horizons beyond product discovery are possible, not committed.",
      sections: [],
    },
    {
      id: "risk",
      number: 14,
      title: "Risk and Limitations",
      label: "CURRENT",
      summary:
        "Volatility, liquidity risk, third-party platform risk, wallet/security risk, software beta risk, data accuracy limits, and roadmap uncertainty.",
      sections: [],
    },
    {
      id: "governance",
      number: 15,
      title: "Governance and Decision-Making",
      label: "CURRENT",
      summary:
        "Actual control described honestly: owner-led direction today, community feedback, transparent roadmap updates.",
      sections: [],
    },
    {
      id: "closing-thesis",
      number: 16,
      title: "Closing Thesis",
      label: "CURRENT",
      summary:
        "XRPMan began as a token; the long-term thesis is a builder ecosystem judged by what is actually built, shipped, used, and maintained.",
      sections: [],
    },
  ],
};
