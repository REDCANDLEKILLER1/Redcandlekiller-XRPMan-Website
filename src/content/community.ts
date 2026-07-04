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
  /** Null until the exact official URL is confirmed by the owner. */
  url: string | null;
}

export const communityChannels: CommunityChannel[] = [
  {
    id: "x",
    name: "X",
    summary: "Official X presence for XRPMan / RedCandleKiller.",
    url: null,
  },
  {
    id: "telegram",
    name: "Telegram",
    summary: "Official Telegram community.",
    url: null,
  },
  {
    id: "shows",
    name: "Shows & Spaces",
    summary: "Recurring community shows, spaces, and live sessions.",
    url: null,
  },
];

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
  "Exact official links are pending owner confirmation and will be published on the transparency page once verified. Beware of impersonators." as const;
