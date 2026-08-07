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
  {
    id: "three-legends-boo",
    name: "Three Legends — Boo Edition",
    url: "https://ladycafe.io/collection/three-legends-boo-044d875b",
    marketplace: "ladycafe.io",
    description:
      "A collectible music NFT with RedCandleKiller, Mr. Zamn, and Boo — the ghost side of the Three Legends drop.",
    official: true,
  },
  {
    id: "three-legends-spiffy",
    name: "Three Legends — Spiffy Edition",
    url: "https://imcollectibles.io/collections/3-legends-redcandlekiller-mrzamn-spiffy-edition-777/",
    marketplace: "imcollectibles.io",
    description:
      "A collectible music NFT with RedCandleKiller, Mr. Zamn, and Spiffy — the West Coast side of the Three Legends drop.",
    official: true,
  },
  {
    id: "xrpman-born-in-the-swamp",
    name: "XRPMan: Born in the Swamp",
    url: "https://xrp.cafe/collection/xrpman-born-in-the-swamp",
    marketplace: "xrp.cafe",
    description:
      "A music NFT — an original song written, produced, and performed by RedCandleKiller.",
    official: true,
  },
  {
    id: "xrpl-after-dark",
    name: "XRPL After Dark",
    url: "https://xrp.cafe/collection/xrpman-and-mr-zamn-presentxrpl-after-dark",
    marketplace: "xrp.cafe",
    description:
      "A collaboration music NFT by RedCandleKiller featuring Mr. Zamn & Keda.",
    official: true,
  },
];

export const nftMarketplaceNote =
  "These collections are listed on independent third-party XRPL marketplaces not operated by XRPMan (see each collection's marketplace above). Confirm the collection before buying." as const;

// ─────────────────────────────────────────────────────────────
// Comics. Unlike the NFT marketplaces, the comics site is
// first-party — operated within the XRPMan / RedCandleKiller
// ecosystem — so it links directly with no third-party caveat.
// ─────────────────────────────────────────────────────────────

export const comicsSite = {
  label: "RedCandleKiller Comics",
  url: "https://redcandlekillercomics.xyz",
  note: "First-party comics site operated within the XRPMan ecosystem.",
} as const;

// ─────────────────────────────────────────────────────────────
// Videos. The official channel lives on YouTube (a third-party
// platform). Canonical channel URL only — no share-tracking params.
// ─────────────────────────────────────────────────────────────

export const videosChannel = {
  label: "RedCandleKiller on YouTube",
  url: "https://www.youtube.com/@redcandlekiller",
  note: "Official YouTube channel.",
} as const;

// ─────────────────────────────────────────────────────────────
// Music. First-party tracks hosted in /public/assets/audio and
// played inline. Add tracks here as they are delivered; the
// Music card renders a simple native-audio playlist.
// ─────────────────────────────────────────────────────────────

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  /** Optional featured collaborators, rendered as "feat. …". */
  features?: string;
  /** Path under /public to the hosted audio file. */
  src: string;
  /** MIME type for the <source> element (m4a/AAC = audio/mp4). */
  type: string;
}

export const musicTracks: MusicTrack[] = [
  {
    id: "fade-away",
    title: "Fade Away",
    artist: "RedCandleKiller",
    src: "/assets/audio/fade-away.m4a",
    type: "audio/mp4",
  },
  {
    id: "ride-with-me",
    title: "Ride with Me",
    artist: "RedCandleKiller",
    features: "Keta & Mr. Zamn",
    src: "/assets/audio/ride-with-me.m4a",
    type: "audio/mp4",
  },
  {
    id: "born-in-the-swamp",
    title: "Born in the Swamp",
    artist: "RedCandleKiller",
    src: "/assets/audio/born-in-the-swamp.m4a",
    type: "audio/mp4",
  },
  {
    id: "friday-night-fiesta",
    title: "Friday Night Fiesta",
    artist: "RedCandleKiller",
    features: "Mr. Zamn & Keda, guest Joseph",
    src: "/assets/audio/friday-night-fiesta.m4a",
    type: "audio/mp4",
  },
  {
    id: "xrpl-after-dark",
    title: "XRPL After Dark",
    artist: "RedCandleKiller",
    features: "Mr. Zamn & Keda",
    src: "/assets/audio/xrpl-after-dark.m4a",
    type: "audio/mp4",
  },
  {
    id: "shadowwatch-report",
    title: "ShadowWatch Report",
    artist: "RedCandleKiller",
    src: "/assets/audio/shadowwatch-report.m4a",
    type: "audio/mp4",
  },
  {
    id: "king-of-the-ledger",
    title: "King of the Ledger",
    artist: "RedCandleKiller",
    src: "/assets/audio/king-of-the-ledger.m4a",
    type: "audio/mp4",
  },
  {
    id: "3-legends-boo",
    title: "3 Legends (Boo Edition)",
    artist: "RedCandleKiller & Mr. Zamn",
    features: "Boo",
    src: "/assets/audio/3-legends-boo.m4a",
    type: "audio/mp4",
  },
  {
    id: "3-legends-spiffy",
    title: "3 Legends (Spiffy Edition)",
    artist: "RedCandleKiller & Mr. Zamn",
    features: "Spiffy",
    src: "/assets/audio/3-legends-spiffy.m4a",
    type: "audio/mp4",
  },
  {
    id: "dip-a-toe",
    title: "DipAToe",
    artist: "RedCandleKiller",
    src: "/assets/audio/dip-a-toe.m4a",
    type: "audio/mp4",
  },
  {
    id: "heroes-of-the-ledger",
    title: "Heroes of the Ledger",
    artist: "RedCandleKiller",
    features: "Mr. Zamn",
    src: "/assets/audio/heroes-of-the-ledger.m4a",
    type: "audio/mp4",
  },
  {
    id: "crown-of-our-flame",
    title: "Crown of Our Flame",
    artist: "RedCandleKiller",
    src: "/assets/audio/crown-of-our-flame.m4a",
    type: "audio/mp4",
  },
];
