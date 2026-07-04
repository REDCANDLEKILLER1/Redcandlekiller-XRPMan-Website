import type { ProjectStatus } from "@/lib/status";

// ─────────────────────────────────────────────────────────────
// Ecosystem entries from the master plan. Statuses below are
// conservative Phase 0 placeholders: nothing is presented as
// LIVE until the owner verifies deployment state. Each entry
// carries `statusVerified` so the UI can flag pending items.
// ─────────────────────────────────────────────────────────────

export interface EcosystemEntry {
  id: string;
  name: string;
  status: ProjectStatus;
  /** False until the owner confirms the real deployment state. */
  statusVerified: boolean;
  summary: string;
  imageId?: string;
}

export const ecosystem: EcosystemEntry[] = [
  {
    id: "shadowwatch",
    name: "ShadowWatch",
    status: "ACTIVE BUILD",
    statusVerified: false,
    summary:
      "Wallet monitoring and transaction-intelligence system for the XRP Ledger. Capabilities will be described only as verified.",
    imageId: "IMG-ECO-001",
  },
  {
    id: "multiwallet",
    name: "XRPMan Wallet / Multiwallet Suite",
    status: "ACTIVE BUILD",
    statusVerified: false,
    summary:
      "Multiwallet access and watch-only tooling. No custody, signing, or live-mainnet claims until verified.",
    imageId: "IMG-ECO-002",
  },
  {
    id: "token-terminal",
    name: "Token Terminal / DEX Tooling",
    status: "ACTIVE BUILD",
    statusVerified: false,
    summary:
      "First-party market interfaces including dexrpl.xyz and xrpldex.xyz for XRPL trading access.",
    imageId: "IMG-ECO-003",
  },
  {
    id: "nft-player",
    name: "NFT Player",
    status: "EXPERIMENT",
    statusVerified: false,
    summary: "NFT media viewing and playback experiments on the XRP Ledger.",
    imageId: "IMG-ECO-004",
  },
  {
    id: "comics",
    name: "RedCandleKiller Comics",
    status: "ACTIVE BUILD",
    statusVerified: false,
    summary:
      "Comic and visual IP universe around XRPMan and the RedCandleKiller identity.",
    imageId: "IMG-ECO-005",
  },
  {
    id: "music-media",
    name: "Music / Media",
    status: "ACTIVE BUILD",
    statusVerified: false,
    summary: "Original music and media releases tied to the XRPMan universe.",
    imageId: "IMG-ECO-006",
  },
  {
    id: "striker",
    name: "Striker",
    status: "EXPERIMENT",
    statusVerified: false,
    summary:
      "Separately governed trading / arbitrage system. Automated trading claims stay strictly aligned to actual state.",
    imageId: "IMG-ECO-007",
  },
  {
    id: "atix",
    name: "ATIX Relationship",
    status: "FUTURE OPTION",
    statusVerified: false,
    summary:
      "Ecosystem relationship to be described only with approved wording.",
    imageId: "IMG-ECO-008",
  },
  {
    id: "coded",
    name: "CODED / Game Work",
    status: "EXPERIMENT",
    statusVerified: false,
    summary: "Game and interactive-storytelling work in the XRPMan universe.",
    imageId: "IMG-ECO-009",
  },
];

export const ecosystemNote =
  "Statuses shown are Phase 0 placeholders pending owner verification. No project is presented as LIVE until its deployment state is confirmed." as const;
