// ─────────────────────────────────────────────────────────────
// Community channels. Exact URLs are intentionally absent until the
// owner confirms official links — publishing a wrong link is an
// impersonation risk. Informal relationships are not presented as
// formal partnerships.
// ─────────────────────────────────────────────────────────────

export interface CommunityChannel {
  id: string;
  name: string;
  summary: string;
  /** Public handle to display, e.g. "@redcandlekiller". */
  handle?: string;
  /** Null until the exact official URL is confirmed by the owner. */
  url: string | null;
}

export const communityChannels: CommunityChannel[] = [
  {
    id: "x",
    name: "X",
    summary: "Official X presence for XRPMan / RedCandleKiller.",
    handle: "@redcandlekiller",
    url: "https://x.com/redcandlekiller",
  },
  {
    id: "telegram",
    name: "Telegram",
    summary: "Join the official XRPMan Telegram community.",
    url: "https://t.me/+z3Z18EnHe2pjYTIx",
  },
  {
    id: "shows",
    name: "Shows & Spaces",
    summary: "Recurring community shows, spaces, and live sessions.",
    url: null,
  },
];

// ─────────────────────────────────────────────────────────────
// Partnerships. RedCandleKiller's direct, formal partnerships on the
// XRP Ledger (dev of XMEME; on paper with TruFi DAO). These are the
// only two direct partnerships listed — the broader "building for"
// work is deliberately kept out. Separate teams and tokens from
// $XRPMAN. Logos used with each project's own identity.
// ─────────────────────────────────────────────────────────────

export interface Partner {
  id: string;
  name: string;
  /** Path under /public to the project logo. */
  logo: string;
  description: string;
  url: string;
  handle?: string;
}

export const partners: Partner[] = [
  {
    id: "xmeme",
    name: "XMEME",
    logo: "/assets/images/COLLAB-XMEME__logo__512x512.webp",
    description:
      "$XMEME — an OG, community-owned XRPL meme coin built on the XRP Ledger. RedCandleKiller is the developer; Stone (@Stone_XRPL) is the owner.",
    url: "https://xmemecoinxrpl.com",
    handle: "@xmemecoinxrpl",
  },
  {
    id: "trufi",
    name: "TruFi DAO",
    logo: "/assets/images/COLLAB-TRUFI__logo__512x512.webp",
    description:
      "TruFi DAO — a public trust engine and intake system, the “Gateway to Web3.” RedCandleKiller is a formal partner.",
    url: "https://trufidao.com",
    handle: "@TruFiDAO",
  },
];

export const partnersNote =
  "RedCandleKiller's direct, formal partnerships on the XRP Ledger. These are separate teams and tokens from $XRPMAN — verify each project's own identity." as const;

export const communityTouchpoints: { title: string; body: string }[] = [
  {
    title: "Collaborators & creators",
    body: "Builders, testers, and creative collaborators contribute across the ecosystem. Relationships are described as they actually are — not framed as formal partnerships without approval.",
  },
  {
    title: "Community education",
    body: "Wallet safety, token verification, and how to tell first-party from third-party are recurring themes, not afterthoughts.",
  },
];

export const communityNote =
  "These are the official XRPMan / RedCandleKiller channels. Always confirm you are in the official channels before trusting a link or a DM — impersonators exist." as const;
