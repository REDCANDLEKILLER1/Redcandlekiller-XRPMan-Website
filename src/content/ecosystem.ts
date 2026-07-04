import type { ProjectStatus } from "@/lib/status";

// ─────────────────────────────────────────────────────────────
// Ecosystem map. Statuses are deliberately conservative and carry
// `statusVerified: false` until the owner confirms real deployment
// state. Nothing is marked LIVE on assumption. Informal
// relationships are not presented as formal partnerships.
// ─────────────────────────────────────────────────────────────

export type EcosystemCategory =
  | "Market"
  | "Wallet"
  | "Intelligence"
  | "Creative"
  | "Games";

export interface EcosystemEntry {
  id: string;
  name: string;
  category: EcosystemCategory;
  status: ProjectStatus;
  /** False until the owner confirms the real deployment state. */
  statusVerified: boolean;
  summary: string;
  imageId?: string;
  /** Only set when the deployment URL is confirmed public. */
  url?: string;
}

export const ecosystem: EcosystemEntry[] = [
  {
    id: "dexrpl",
    name: "dexrpl.xyz",
    category: "Market",
    status: "ACTIVE BUILD",
    statusVerified: false,
    summary:
      "First-party XRPL trading terminal. One of the two primary buy routes for $XRPMAN.",
    imageId: "IMG-ECO-003",
    url: "https://dexrpl.xyz",
  },
  {
    id: "xrpldex",
    name: "xrpldex.xyz",
    category: "Market",
    status: "ACTIVE BUILD",
    statusVerified: false,
    summary:
      "First-party XRPL DEX interface. The second primary buy route for $XRPMAN.",
    imageId: "IMG-ECO-003",
    url: "https://xrpldex.xyz",
  },
  {
    id: "shadowwatch",
    name: "ShadowWatch",
    category: "Intelligence",
    status: "ACTIVE BUILD",
    statusVerified: false,
    summary:
      "Wallet monitoring and transaction-intelligence work for the XRP Ledger. Capabilities are described only as verified, and planned features are kept separate from current ones.",
    imageId: "IMG-ECO-001",
  },
  {
    id: "multiwallet",
    name: "XRPMan Wallet / Multiwallet",
    category: "Wallet",
    status: "ACTIVE BUILD",
    statusVerified: false,
    summary:
      "Multiwallet access and watch-only tooling. No custody, signing, or live-mainnet claims until verified.",
    imageId: "IMG-ECO-002",
  },
  {
    id: "nft-player",
    name: "NFT Player",
    category: "Creative",
    status: "EXPERIMENT",
    statusVerified: false,
    summary: "NFT media viewing and playback experiments on the XRP Ledger.",
    imageId: "IMG-ECO-004",
  },
  {
    id: "comics",
    name: "RedCandleKiller Comics",
    category: "Creative",
    status: "ACTIVE BUILD",
    statusVerified: false,
    summary:
      "The comic and visual-IP universe around XRPMan and the RedCandleKiller identity.",
    imageId: "IMG-ECO-005",
  },
  {
    id: "music-media",
    name: "Music / Media",
    category: "Creative",
    status: "ACTIVE BUILD",
    statusVerified: false,
    summary: "Original music and media releases tied to the XRPMan universe.",
    imageId: "IMG-ECO-006",
  },
  {
    id: "striker",
    name: "Striker",
    category: "Market",
    status: "EXPERIMENT",
    statusVerified: false,
    summary:
      "A separately governed trading / arbitrage system. Automated-trading, signing, and mainnet-execution claims stay strictly aligned to actual state.",
    imageId: "IMG-ECO-007",
  },
  {
    id: "coded",
    name: "CODED — Game Work",
    category: "Games",
    status: "EXPERIMENT",
    statusVerified: false,
    summary: "Game and interactive-storytelling work in the XRPMan universe.",
    imageId: "IMG-ECO-008",
  },
  {
    id: "data-research",
    name: "XRPL Data / Research",
    category: "Intelligence",
    status: "FUTURE OPTION",
    statusVerified: false,
    summary:
      "Possible reusable XRPL data services, wallet-graph views, and research interfaces. Direction only — not committed.",
    imageId: "IMG-ECO-009",
  },
];

export const ecosystemNote =
  "Statuses are conservative and pending owner verification. No project is presented as LIVE until its deployment state is confirmed, and planned capabilities are kept separate from current ones." as const;

export const ecosystemCategoryOrder: EcosystemCategory[] = [
  "Market",
  "Wallet",
  "Intelligence",
  "Creative",
  "Games",
];
