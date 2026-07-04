// ─────────────────────────────────────────────────────────────
// Media / creative universe categories. Actual catalog entries
// arrive later after verification — no counts are fabricated.
// Categories use HUD/CSS tiles, not one image each.
// ─────────────────────────────────────────────────────────────

export interface MediaCategory {
  id: string;
  name: string;
  summary: string;
}

export const mediaCategories: MediaCategory[] = [
  {
    id: "music",
    name: "Music",
    summary: "Original music releases from the XRPMan universe.",
  },
  {
    id: "comics",
    name: "Comics",
    summary: "RedCandleKiller Comics — the XRPMan character universe.",
  },
  {
    id: "nfts",
    name: "NFTs",
    summary: "NFT media experiments on the XRP Ledger.",
  },
  {
    id: "videos",
    name: "Videos",
    summary: "Video content, clips, and promos.",
  },
  {
    id: "games",
    name: "Games",
    summary: "Interactive and game work in the XRPMan universe.",
  },
  {
    id: "promo-art",
    name: "Promo Art",
    summary: "Cinematic promotional artwork.",
  },
];

export const mediaNote =
  "The media catalog is inventoried and verified before publication. This page shows the category structure; individual releases and counts are added as they are confirmed." as const;
