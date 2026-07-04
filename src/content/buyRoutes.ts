// ─────────────────────────────────────────────────────────────
// Buy / trading routes. First-party vs third-party labeling is a
// non-negotiable: never collapse the distinction.
// ─────────────────────────────────────────────────────────────

export type BuyRouteParty = "FIRST_PARTY" | "THIRD_PARTY";

export interface BuyRoute {
  id: string;
  name: string;
  url: string;
  party: BuyRouteParty;
  description: string;
  /** Third-party routes must be verified before being listed publicly. */
  verified: boolean;
}

export const buyRoutes: BuyRoute[] = [
  {
    id: "dexrpl",
    name: "dexrpl.xyz",
    url: "https://dexrpl.xyz",
    party: "FIRST_PARTY",
    description:
      "First-party XRPL trading terminal operated within the XRPMan ecosystem.",
    verified: true,
  },
  {
    id: "xrpldex",
    name: "xrpldex.xyz",
    url: "https://xrpldex.xyz",
    party: "FIRST_PARTY",
    description:
      "First-party XRPL DEX interface operated within the XRPMan ecosystem.",
    verified: true,
  },
  // Third-party XRPL market interfaces will be added here only after
  // explicit verification per the master plan. Do not add unverified
  // routes during Phase 0.
];

export const buyRouteNotes = {
  firstParty:
    "Operated by the XRPMan / RedCandleKiller ecosystem. Always confirm the exact domain before connecting a wallet.",
  thirdParty:
    "Independent platforms not operated by XRPMan. Verified third-party routes will be listed here after review — none are published in Phase 0.",
  verifyIdentity:
    "Before buying, verify the token against the exact issuer address and currency hex shown on this site. Impersonation tokens exist on every ledger.",
} as const;
