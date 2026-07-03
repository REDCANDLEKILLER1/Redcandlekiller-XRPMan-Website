// ─────────────────────────────────────────────────────────────
// Community channels. URLs are intentionally absent until the
// owner confirms exact official links — publishing a wrong
// community link is an impersonation risk.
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
    summary: "Recurring community shows and touchpoints.",
    url: null,
  },
];

export const communityNote =
  "Exact official links are pending owner confirmation and will be published on the transparency page once verified. Beware of impersonators." as const;
