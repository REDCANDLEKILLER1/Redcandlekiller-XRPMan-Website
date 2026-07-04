import type { ProjectStatus } from "@/lib/status";

// ─────────────────────────────────────────────────────────────
// App directory entries. Live links, screenshots, and exact
// deployment state land in Phase 3. Only the two first-party
// terminals carry URLs in Phase 0 because they are locked in
// the planning source.
// ─────────────────────────────────────────────────────────────

export interface AppEntry {
  id: string;
  name: string;
  status: ProjectStatus;
  statusVerified: boolean;
  summary: string;
  url?: string;
  imageId?: string;
}

export const apps: AppEntry[] = [
  {
    id: "dexrpl",
    name: "dexrpl.xyz",
    status: "ACTIVE BUILD",
    statusVerified: false,
    summary: "First-party XRPL trading terminal.",
    url: "https://dexrpl.xyz",
    imageId: "IMG-ECO-003",
  },
  {
    id: "xrpldex",
    name: "xrpldex.xyz",
    status: "ACTIVE BUILD",
    statusVerified: false,
    summary: "First-party XRPL DEX interface.",
    url: "https://xrpldex.xyz",
    imageId: "IMG-ECO-003",
  },
  {
    id: "shadowwatch",
    name: "ShadowWatch",
    status: "ACTIVE BUILD",
    statusVerified: false,
    summary: "XRPL wallet monitoring and transaction intelligence.",
    imageId: "IMG-ECO-001",
  },
  {
    id: "nft-player",
    name: "NFT Player",
    status: "EXPERIMENT",
    statusVerified: false,
    summary: "NFT media viewing experiments.",
    imageId: "IMG-ECO-004",
  },
];

export const appsNote =
  "The full product directory — screenshots, deployment links, and verified statuses — arrives in a later phase. Entries above are placeholders pending verification." as const;
