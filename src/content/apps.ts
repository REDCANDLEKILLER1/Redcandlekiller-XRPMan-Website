import type { ProjectStatus } from "@/lib/status";

// ─────────────────────────────────────────────────────────────
// Product directory. Live URLs appear only when the deployment is
// confirmed public. Statuses are conservative and carry
// `statusVerified: false` until the owner confirms. Cards are
// text + status, not decorative imagery.
// ─────────────────────────────────────────────────────────────

export type AppCategory = "Market" | "Wallet" | "Intelligence" | "Media";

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
    name: "NFT Player",
    category: "Media",
    status: "EXPERIMENT",
    statusVerified: false,
    summary: "NFT media viewing and playback experiments.",
  },
];

export const appsNote =
  "Deployment links appear only when a product is confirmed public. Statuses are conservative and pending owner verification — nothing is marked LIVE on assumption." as const;

export const appsCategoryOrder: AppCategory[] = [
  "Market",
  "Wallet",
  "Intelligence",
  "Media",
];
