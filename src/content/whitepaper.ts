import type { SourceStatus } from "@/content/provenance";

// ─────────────────────────────────────────────────────────────
// Typed whitepaper schema + published readable document.
// Every chapter carries grounded content. The Economic Model states
// the project's non-promissory stance (no invented supply, yield, or
// return figures); the Roadmap describes capability-based horizons.
// Maturity labels are visible throughout.
//
// Provenance: every section carries a sourceStatus; only public-
// cleared sections render (see @/content/provenance). Personal/
// family details are intentionally omitted from public copy.
// ─────────────────────────────────────────────────────────────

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
  id: string;
  heading: string;
  sourceStatus: SourceStatus;
  label?: WhitepaperLabel;
  paragraphs: string[];
}

export interface WhitepaperChapter {
  id: string;
  number: number;
  title: string;
  label?: WhitepaperLabel;
  /** Provenance for the chapter summary prose (gated on the render path). */
  summarySourceStatus: SourceStatus;
  summary: string;
  sections: WhitepaperSection[];
}

export interface WhitepaperDocument {
  title: string;
  subtitle: string;
  version: string;
  publishedDate: string;
  updatedDate: string;
  currentStateCutoff: string;
  status: "DRAFT" | "PUBLISHED";
  changelog: WhitepaperChangelogEntry[];
  chapters: WhitepaperChapter[];
}

export const whitepaper: WhitepaperDocument = {
  title: "XRPMan: From Token to Builder Ecosystem",
  subtitle:
    "A RedCandleKiller roadmap for tools, media, community, and utility on the XRP Ledger",
  version: "v1.0.0",
  publishedDate: "2026-07-03",
  updatedDate: "2026-07-09",
  currentStateCutoff: "2026-07-09",
  status: "PUBLISHED",
  changelog: [
    {
      version: "v1.0.0",
      date: "2026-07-09",
      notes:
        "First published release: Economic Model and Roadmap chapters completed with grounded, non-promissory content (no invented supply, yield, or return figures). No empty chapters remain. Status promoted from draft to published.",
    },
    {
      version: "v0.1.0-draft",
      date: "2026-07-04",
      notes:
        "Phase 1 readable draft: grounded sections added to strong chapters; economics and roadmap detail held for a fresh audit; per-section provenance added.",
    },
    {
      version: "v0.0.1-structure",
      date: "2026-07-03",
      notes:
        "Phase 0 structural scaffold: chapter architecture, anchors, and labels.",
    },
  ],
  chapters: [
    {
      id: "executive-summary",
      number: 1,
      summarySourceStatus: "OWNER_CONFIRMED",
      title: "Executive Summary",
      label: "CURRENT",
      summary:
        "XRPMan as the center of a broader creator-builder effort on the XRP Ledger.",
      sections: [
        {
          id: "es-overview",
          heading: "What XRPMan is",
          sourceStatus: "OWNER_CONFIRMED",
          paragraphs: [
            "XRPMan is a builder-led ecosystem on the XRP Ledger that combines a token identity with software tools, wallet and trading interfaces, transaction-intelligence work, comics, music, games, and community participation.",
            "The thesis is simple: the project should be judged by what is actually built, shipped, used, and maintained — not by promises. This document separates what exists now from what is in build and what is only a possible future direction.",
          ],
        },
      ],
    },
    {
      id: "builder-story",
      number: 2,
      summarySourceStatus: "OWNER_CONFIRMED",
      title: "The Founder / Builder Story",
      label: "CURRENT",
      summary:
        "Louisiana roots, carpenter by trade, artist and builder by passion.",
      sections: [
        {
          id: "bs-roots",
          heading: "From the trade to the ledger",
          sourceStatus: "OWNER_CONFIRMED",
          paragraphs: [
            "RedCandleKiller builds from Louisiana: a carpenter by trade, an artist, musician, and comic creator by passion, and a self-directed developer by necessity. The creative work came first and still sets the tone.",
            "XRPMan launched as a token on the XRP Ledger on January 21, 2025, giving that creative universe a home and a reason to build real software around it. Much of the work happens at night, around trade work — which is exactly why the roadmap favors shipping small and never overstating readiness.",
          ],
        },
      ],
    },
    {
      id: "why-xrpman",
      number: 3,
      summarySourceStatus: "OWNER_CONFIRMED",
      title: "Why XRPMan Exists",
      label: "CURRENT",
      summary:
        "Builder independence, community participation, and creative IP tied to real output.",
      sections: [
        {
          id: "why-themes",
          heading: "Core themes",
          sourceStatus: "OWNER_CONFIRMED",
          paragraphs: [
            "XRPMan exists to keep building independently: usable XRPL tools, creative IP tied to real output, and transparency about what is live versus experimental versus future-facing.",
            "The long-term view is ecosystem thinking rather than a single-product identity — a set of small, honest products that reinforce each other.",
          ],
        },
      ],
    },
    {
      id: "token-identity",
      number: 4,
      summarySourceStatus: "OWNER_CONFIRMED",
      title: "Token Identity and Verification",
      label: "CURRENT",
      summary:
        "Locked identifiers, first-party links, and anti-impersonation guidance. Verified facts only.",
      sections: [
        {
          id: "ti-locked",
          heading: "Locked identifiers",
          sourceStatus: "EXTERNALLY_VERIFIED",
          paragraphs: [
            "Brand: XRPMan. Ticker: $XRPMAN. Issuer: rpCB8upQziQR6P5YbHnZZAqqTMePQ8pCTR. Currency hex: 245852504D414E00000000000000000000000000.",
            "The issuer address and currency hex together are the only proof of the real token. First-party terminals are dexrpl.xyz and xrpldex.xyz; any other interface is third-party. Supply, holder, liquidity, and market figures are not published without a timestamp and source.",
          ],
        },
      ],
    },
    {
      id: "ecosystem-today",
      number: 5,
      summarySourceStatus: "OWNER_CONFIRMED",
      title: "The Ecosystem Today",
      label: "IN BUILD",
      summary:
        "Every system classified with the locked status taxonomy; nothing marked live on assumption.",
      sections: [
        {
          id: "et-status",
          heading: "Honest status for everything",
          sourceStatus: "OWNER_CONFIRMED",
          paragraphs: [
            "Each system carries one status: LIVE, BETA, TESTNET, ACTIVE BUILD, EXPERIMENT, FUTURE OPTION, or ARCHIVED. Current work spans market terminals (dexrpl.xyz, xrpldex.xyz), ShadowWatch monitoring, an NFT player, comics, music, and CODED game work.",
            "Statuses stay conservative until deployment state is confirmed, and planned capabilities are always kept separate from current ones.",
          ],
        },
      ],
    },
    {
      id: "product-philosophy",
      number: 6,
      summarySourceStatus: "OWNER_CONFIRMED",
      title: "Product Philosophy",
      label: "CURRENT",
      summary:
        "Ship small, test first, keep wallet safety explicit, never overstate readiness.",
      sections: [
        {
          id: "pp-principles",
          heading: "Principles",
          sourceStatus: "OWNER_CONFIRMED",
          paragraphs: [
            "Ship small and preserve rollback paths. Test first. Separate live, testnet, experiment, and future. Keep wallet safety explicit and never request seeds or keys. Prefer useful interfaces over hype, and make technical systems understandable to ordinary users.",
          ],
        },
      ],
    },
    {
      id: "creative-ip",
      number: 7,
      summarySourceStatus: "OWNER_CONFIRMED",
      title: "Creative IP Layer",
      label: "IN BUILD",
      summary:
        "Comics, characters, music, NFTs, games, and visual storytelling as part of the identity.",
      sections: [
        {
          id: "cip-why",
          heading: "Not a side project",
          sourceStatus: "OWNER_CONFIRMED",
          paragraphs: [
            "The creative universe — the XRPMan character, RedCandleKiller Comics, music releases, NFT media experiments, and game work — is part of the identity and distribution system, not decoration bolted onto a token.",
          ],
        },
      ],
    },
    {
      id: "intelligence-layer",
      number: 8,
      summarySourceStatus: "OWNER_CONFIRMED",
      title: "Intelligence and Monitoring Layer",
      label: "IN BUILD",
      summary:
        "Wallet monitoring and transaction intelligence, described strictly by verified capability.",
      sections: [
        {
          id: "il-shadowwatch",
          heading: "ShadowWatch and beyond",
          sourceStatus: "OWNER_CONFIRMED",
          paragraphs: [
            "The direction covers wallet monitoring, transaction intelligence, entity discovery, and explainable alerts. ShadowWatch is described only by its verified current capabilities, with planned capabilities clearly separated.",
          ],
        },
      ],
    },
    {
      id: "market-tooling",
      number: 9,
      summarySourceStatus: "OWNER_CONFIRMED",
      title: "Trading and Market Tooling Layer",
      label: "IN BUILD",
      summary:
        "First-party terminals, DEX access, and research tooling aligned to actual state.",
      sections: [
        {
          id: "mt-terminals",
          heading: "First-party terminals",
          sourceStatus: "OWNER_CONFIRMED",
          paragraphs: [
            "dexrpl.xyz and xrpldex.xyz are the first-party market interfaces. Automated-trading, signing, and mainnet-execution claims stay strictly aligned to actual state.",
          ],
        },
      ],
    },
    {
      id: "community-layer",
      number: 10,
      summarySourceStatus: "OWNER_CONFIRMED",
      title: "Community Layer",
      label: "CURRENT",
      summary: "X, Telegram, recurring shows, collaborators, and education.",
      sections: [
        {
          id: "cl-shape",
          heading: "How the community works",
          sourceStatus: "OWNER_CONFIRMED",
          paragraphs: [
            "The community spans X, Telegram, recurring shows and spaces, collaborators, testers, and creators. Informal relationships are not presented as formal partnerships, and exact official links are published only once verified.",
          ],
        },
      ],
    },
    {
      id: "economic-model",
      number: 11,
      summarySourceStatus: "OWNER_CONFIRMED",
      title: "Economic Model",
      label: "CURRENT",
      summary:
        "A creative and utility identity, not an investment product. No appreciation, return, liquidity, or yield promises.",
      sections: [
        {
          id: "em-stance",
          heading: "A utility and identity token, not a yield product",
          sourceStatus: "OWNER_CONFIRMED",
          paragraphs: [
            "$XRPMAN is the identity and access layer for a builder-led ecosystem — not a security, a fund, or a yield instrument. The project makes no promise of price appreciation, return, dividend, buyback, or guaranteed liquidity, and none should be inferred from anything on this site.",
            "Any market figure — supply distribution, holder counts, trustlines, liquidity, or market capitalization — is only meaningful with a timestamp and a verifiable source. Those numbers are deliberately not published here as static claims, because they change constantly and are easy to misrepresent. Verify them yourself against the locked issuer and currency hex.",
          ],
        },
        {
          id: "em-value",
          heading: "Where value is meant to come from",
          sourceStatus: "OWNER_CONFIRMED",
          paragraphs: [
            "The intended value of the ecosystem is the utility of what actually gets built and used: the first-party market terminals, monitoring and intelligence tooling, the creative catalog, and community participation. The token ties that output together; it does not substitute for it.",
            "This keeps incentives honest. The project is judged by shipped, maintained software and real creative work — not by economic promises. Economic details are only ever added here once they are factual, current, and sourced.",
          ],
        },
      ],
    },
    {
      id: "roadmap",
      number: 12,
      summarySourceStatus: "OWNER_CONFIRMED",
      title: "Roadmap",
      label: "IN BUILD",
      summary:
        "Capability-based horizons, not price promises. Detail is refined against real progress.",
      sections: [
        {
          id: "rm-committed",
          heading: "Committed horizons (underway)",
          sourceStatus: "OWNER_CONFIRMED",
          label: "IN BUILD",
          paragraphs: [
            "Two near-term horizons are committed and in progress. The first consolidates the official presence: this website, verified links, token identity, the ecosystem directory, the transparency page, this whitepaper, and the media archive.",
            "The second unifies product discovery: one ecosystem map, an app status registry, deployment links, changelogs and release notes, and diagnostics and support paths.",
          ],
        },
        {
          id: "rm-directions",
          heading: "Future directions (not commitments)",
          sourceStatus: "OWNER_CONFIRMED",
          label: "FUTURE DIRECTION",
          paragraphs: [
            "Later horizons are possible directions, deliberately not promises, and are refined only against real progress. They span shared identity and access (wallet-aware preferences, safe account linking, shared navigation and cross-app deep links); intelligence and data (reusable XRPL data services, wallet-graph APIs, alerting and entity labeling, public research views); a creator ecosystem (comics, music, and NFT media, game assets, creator collaboration and licensing, collector experiences); and agent-assisted builder operations (shared release dashboards, AI-assisted diagnostics, automated documentation, safe deployment checklists).",
            "Nothing in these horizons is scheduled or guaranteed. Each item graduates to a committed horizon only when it is actually being built.",
          ],
        },
      ],
    },
    {
      id: "risk",
      number: 13,
      summarySourceStatus: "OWNER_CONFIRMED",
      title: "Risk and Limitations",
      label: "CURRENT",
      summary:
        "Volatility, liquidity, third-party, wallet/security, beta, and data-accuracy risk.",
      sections: [
        {
          id: "risk-list",
          heading: "Known risks",
          sourceStatus: "OWNER_CONFIRMED",
          paragraphs: [
            "Digital assets are volatile and can lose value. Liquidity is not guaranteed. Third-party platforms carry their own risk. Software in beta or experiment can fail. Data accuracy has limits, and roadmap items are uncertain. Nothing here is financial advice.",
          ],
        },
      ],
    },
    {
      id: "governance",
      number: 14,
      summarySourceStatus: "OWNER_CONFIRMED",
      title: "Governance and Decision-Making",
      label: "CURRENT",
      summary: "Owner-led direction today, described honestly.",
      sections: [
        {
          id: "gov-today",
          heading: "How decisions are made",
          sourceStatus: "OWNER_CONFIRMED",
          paragraphs: [
            "Product direction is owner-led today, informed by community feedback and transparent roadmap updates. The project is not described as a DAO unless that is factually true for the relevant system.",
          ],
        },
      ],
    },
    {
      id: "closing-thesis",
      number: 15,
      summarySourceStatus: "OWNER_CONFIRMED",
      title: "Closing Thesis",
      label: "CURRENT",
      summary:
        "Judged by what is actually built, shipped, used, and maintained.",
      sections: [
        {
          id: "close",
          heading: "The argument",
          sourceStatus: "OWNER_CONFIRMED",
          paragraphs: [
            "XRPMan began as a token, but the long-term thesis is a builder ecosystem where software, creative IP, community, and XRPL utility reinforce each other. The value of the project should be judged by what is actually built, shipped, used, and maintained.",
          ],
        },
      ],
    },
  ],
};
