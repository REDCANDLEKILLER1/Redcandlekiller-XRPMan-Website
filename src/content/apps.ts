import type { ProjectStatus } from "@/lib/status";

// ─────────────────────────────────────────────────────────────
// Product directory. Live URLs appear only when the deployment is
// confirmed public. Statuses are conservative and carry
// `statusVerified: false` until the owner confirms. Cards are
// text + status, not decorative imagery.
// ─────────────────────────────────────────────────────────────

export type AppCategory =
  | "Market"
  | "Wallet"
  | "Intelligence"
  | "Media"
  | "Tools"
  | "Fun"
  | "CornMan";

export interface AppEntry {
  id: string;
  name: string;
  category: AppCategory;
  status: ProjectStatus;
  statusVerified: boolean;
  summary: string;
  /** Only set when the deployment URL is confirmed public. */
  url?: string;
  firstParty?: boolean;
}

export const apps: AppEntry[] = [
  {
    id: "dexrpl",
    name: "dexrpl.xyz",
    category: "Market",
    status: "ACTIVE BUILD",
    statusVerified: false,
    summary: "First-party XRPL trading terminal and primary buy route.",
    url: "https://dexrpl.xyz",
    firstParty: true,
  },
  {
    id: "xrpldex",
    name: "xrpldex.xyz",
    category: "Market",
    status: "ACTIVE BUILD",
    statusVerified: false,
    summary: "First-party XRPL DEX interface and primary buy route.",
    url: "https://xrpldex.xyz",
    firstParty: true,
  },
  {
    id: "shadowwatch",
    name: "ShadowWatch",
    category: "Intelligence",
    status: "ACTIVE BUILD",
    statusVerified: false,
    summary:
      "XRPL wallet monitoring and transaction intelligence. Verified capabilities only.",
    url: "https://shadowwatch.xyz",
  },
  {
    id: "multiwallet",
    name: "XRPMan Wallet / Multiwallet",
    category: "Wallet",
    status: "ACTIVE BUILD",
    statusVerified: false,
    summary:
      "Multiwallet access and watch-only views. No custody or signing claims until verified.",
  },
  {
    id: "nft-player",
    name: "XRPMAN Deck",
    category: "Media",
    status: "ACTIVE BUILD",
    statusVerified: false,
    summary:
      "XRPL NFT media player — play your on-chain and local music, images, and video. Visualizers, screensavers, a 16-band auto-EQ, and a free NFT for connecting.",
    url: "https://xrplnftplayer.xyz",
  },
  {
    id: "escrow",
    name: "XRPMAN Precision Escrow Terminal",
    category: "Wallet",
    status: "ACTIVE BUILD",
    statusVerified: false,
    summary:
      "Self-custody XRPL token time-lock escrow terminal, signed with Xaman. No custody by XRPMan.",
    url: "https://xrpmanescrow.xyz",
  },
  {
    id: "comics",
    name: "RedCandleKiller Comics",
    category: "Media",
    status: "ACTIVE BUILD",
    statusVerified: false,
    summary: "First-party comics site — the XRPMan character universe.",
    url: "https://redcandlekillercomics.xyz",
  },
  {
    id: "skyfall",
    name: "XRPMan Skyfall",
    category: "Tools",
    status: "ACTIVE BUILD",
    statusVerified: false,
    summary:
      "A free XRPL token airdrop tool — batch-distribute your own XRPL token to many wallets. Handy for creators and developers running their own drops.",
    url: "https://skyfall-airdrop.vercel.app",
  },
  {
    id: "coded",
    name: "CODED",
    category: "Fun",
    status: "EXPERIMENT",
    statusVerified: false,
    summary:
      "A playful “decoder” toy — drop in any text and its dramatic gematria engine always lands on 589. Just for fun; no financial meaning.",
    url: "https://coded589.xyz",
  },
  {
    id: "corndex",
    name: "corndex.xyz",
    category: "CornMan",
    status: "ACTIVE BUILD",
    statusVerified: false,
    summary:
      "CornMan's $CORN Token Terminal on the XRP Ledger. A separate token by the same builder — not $XRPMAN, and not a way to buy $XRPMAN.",
    url: "https://corndex.xyz",
  },
];

export const appsNote =
  "Deployment links appear only when a product is confirmed public. Statuses are conservative and pending owner verification — nothing is marked LIVE on assumption." as const;

export const appsCategoryOrder: AppCategory[] = [
  "Market",
  "Wallet",
  "Intelligence",
  "Media",
  "Tools",
  "Fun",
  "CornMan",
];
