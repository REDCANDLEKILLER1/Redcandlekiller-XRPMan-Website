// ─────────────────────────────────────────────────────────────
// Capability-based roadmap horizons from the whitepaper plan.
// Horizons 3+ are possible directions, not commitments — the
// `committed` flag drives that labeling in the UI.
// ─────────────────────────────────────────────────────────────

export interface RoadmapHorizon {
  id: string;
  number: number;
  title: string;
  committed: boolean;
  items: string[];
}

export const roadmap: RoadmapHorizon[] = [
  {
    id: "h1",
    number: 1,
    title: "Consolidate the official presence",
    committed: true,
    items: [
      "Official website",
      "Verified links",
      "Token identity",
      "Ecosystem directory",
      "Transparency page",
      "Whitepaper",
      "Media archive",
    ],
  },
  {
    id: "h2",
    number: 2,
    title: "Unify product discovery",
    committed: true,
    items: [
      "One ecosystem map",
      "App status registry",
      "Deployment links",
      "Changelogs and release notes",
      "Diagnostics and support paths",
    ],
  },
  {
    id: "h3",
    number: 3,
    title: "Shared identity and access",
    committed: false,
    items: [
      "Wallet-aware user preferences",
      "Safe account linking",
      "Shared app navigation",
      "Cross-app deep links",
    ],
  },
  {
    id: "h4",
    number: 4,
    title: "Intelligence and data",
    committed: false,
    items: [
      "Reusable XRPL data services",
      "Wallet graph APIs",
      "Alerting and entity labeling",
      "Public research views",
    ],
  },
  {
    id: "h5",
    number: 5,
    title: "Creator ecosystem",
    committed: false,
    items: [
      "Comics, music, and NFT media",
      "Game assets",
      "Creator collaboration and licensing",
      "Collector experiences",
    ],
  },
  {
    id: "h6",
    number: 6,
    title: "Agent-assisted builder operations",
    committed: false,
    items: [
      "Shared release dashboards",
      "AI-assisted diagnostics",
      "Automated documentation",
      "Safe deployment checklists",
    ],
  },
];
