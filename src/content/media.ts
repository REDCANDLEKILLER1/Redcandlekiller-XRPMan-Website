// ─────────────────────────────────────────────────────────────
// Media / creative universe categories. Actual catalog entries
// (tracks, comics, videos) arrive in Phase 3 after verification.
// ─────────────────────────────────────────────────────────────

export interface MediaCategory {
  id: string;
  name: string;
  summary: string;
  imageId?: string;
}

export const mediaCategories: MediaCategory[] = [
  {
    id: "music",
    name: "Music",
    summary: "Original music releases from the XRPMan universe.",
  },
  {
    id: "nfts",
    name: "NFTs",
    summary: "NFT media experiments on the XRP Ledger.",
  },
  {
    id: "comics",
    name: "Comics",
    summary: "RedCandleKiller Comics — the XRPMan character universe.",
  },
  {
    id: "videos",
    name: "Videos",
    summary: "Video content and promo pieces.",
  },
  {
    id: "promo-art",
    name: "Promo Art",
    summary: "Cinematic promotional artwork.",
  },
  {
    id: "shows",
    name: "Interviews / Shows",
    summary: "Recurring shows, Spaces, and interviews.",
  },
];

export const mediaNote =
  "The media catalog is inventoried and verified before publication. Phase 0 shows the category structure only." as const;
