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

// ─────────────────────────────────────────────────────────────
// NFT collections. Owner-confirmed official collections only.
// These live on third-party XRPL marketplaces (e.g. xrp.cafe) —
// the site links out but never presents a marketplace as first-
// party. Add new collections here; the /media NFTs card renders
// whatever is listed.
// ─────────────────────────────────────────────────────────────

export interface NftCollection {
  id: string;
  /** Display name of the collection. */
  name: string;
  /** Canonical collection URL on the marketplace. */
  url: string;
  /** Third-party marketplace the collection is listed on, e.g. "xrp.cafe". */
  marketplace: string;
  description: string;
  /** True only for collections the owner has confirmed as official. */
  official: boolean;
}

export const nftCollections: NftCollection[] = [
  {
    id: "xrpman-multiverse",
    name: "XRPMan Multiverse",
    url: "https://xrp.cafe/collection/xrpman-multiverse",
    marketplace: "xrp.cafe",
    description:
      "Custom XRPMan NFTs by the developer, minted on the XRP Ledger.",
    official: true,
  },
  {
    id: "xrpman-og-chronicles",
    name: "XRPMan: The OG Chronicles",
    url: "https://xrp.cafe/collection/xrpmanredcandlekiller",
    marketplace: "xrp.cafe",
    description:
      "Hand-drawn character sheets of the original XRPMan design by the developer.",
    official: true,
  },
  {
    id: "xrpman-villain-1",
    name: "XRPMan — Villain Collection #1",
    url: "https://xrp.cafe/collection/xrpman-villain1",
    marketplace: "xrp.cafe",
    description:
      "The first XRPMan villain collection — The Rugger, The Jeeter, Arbitrage, The Red Candle King, and Gensler.",
    official: true,
  },
];

export const nftMarketplaceNote =
  "Listed on xrp.cafe, an independent third-party XRPL marketplace not operated by XRPMan. Confirm the collection before buying." as const;
