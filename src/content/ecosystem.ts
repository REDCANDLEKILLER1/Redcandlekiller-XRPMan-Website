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
  },
  {
    id: "multiwallet",
    name: "XRPMan Wallet / Multiwallet",
    category: "Wallet",
    status: "ACTIVE BUILD",
    statusVerified: false,
    summary:
      "Multiwallet access and watch-only tooling. No custody, signing, or live-mainnet claims until verified.",
  },
  {
    id: "nft-player",
    name: "NFT Player",
    category: "Creative",
    status: "EXPERIMENT",
    statusVerified: false,
    summary: "NFT media viewing and playback experiments on the XRP Ledger.",
  },
  {
    id: "comics",
    name: "RedCandleKiller Comics",
    category: "Creative",
    status: "ACTIVE BUILD",
    statusVerified: false,
    summary:
      "The comic and visual-IP universe around XRPMan and the RedCandleKiller identity.",
  },
  {
    id: "music-media",
    name: "Music / Media",
    category: "Creative",
    status: "ACTIVE BUILD",
    statusVerified: false,
    summary: "Original music and media releases tied to the XRPMan universe.",
  },
  {
    id: "striker",
    name: "Striker",
    category: "Market",
    status: "EXPERIMENT",
    statusVerified: false,
    summary:
      "A separately governed trading / arbitrage system. Automated-trading, signing, and mainnet-execution claims stay strictly aligned to actual state.",
  },
  {
    id: "coded",
    name: "CODED — Game Work",
    category: "Games",
    status: "EXPERIMENT",
    statusVerified: false,
    summary: "Game and interactive-storytelling work in the XRPMan universe.",
  },
  {
    id: "data-research",
    name: "XRPL Data / Research",
    category: "Intelligence",
    status: "FUTURE OPTION",
    statusVerified: false,
    summary:
      "Possible reusable XRPL data services, wallet-graph views, and research interfaces. Direction only — not committed.",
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
