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
  // ── Third-party routes — independent platforms, NOT operated by
  // XRPMan. Each links to the token by the verified issuer + currency
  // hex. Always confirm the token identity before trading.
  {
    id: "xrpl-to",
    name: "XRPL.to",
    url: "https://xrpl.to/token/rpCB8upQziQR6P5YbHnZZAqqTMePQ8pCTR-245852504D414E00000000000000000000000000",
    party: "THIRD_PARTY",
    description: "Third-party XRPL token explorer and trading interface.",
    verified: true,
  },
  {
    id: "first-ledger",
    name: "First Ledger",
    url: "https://firstledger.net/token-v2/rpCB8upQziQR6P5YbHnZZAqqTMePQ8pCTR/245852504D414E00000000000000000000000000",
    party: "THIRD_PARTY",
    description: "Third-party XRPL token launchpad and trading platform.",
    verified: true,
  },
  {
    id: "xpmarket",
    name: "XPMarket",
    url: "https://xpmarket.com/dex/%24XRPMAN-rpCB8upQziQR6P5YbHnZZAqqTMePQ8pCTR/XRP",
    party: "THIRD_PARTY",
    description: "Third-party XRPL DEX and token analytics.",
    verified: true,
  },
  {
    id: "dexscreener",
    name: "Dexscreener",
    url: "https://dexscreener.com/xrpl/245852504D414E00000000000000000000000000.rpCB8upQziQR6P5YbHnZZAqqTMePQ8pCTR",
    party: "THIRD_PARTY",
    description: "Third-party DEX charts and market analytics.",
    verified: true,
  },
];

export const buyRouteNotes = {
  firstParty:
    "Operated by the XRPMan / RedCandleKiller ecosystem. Always confirm the exact domain before connecting a wallet.",
  thirdParty:
    "Independent platforms not operated by XRPMan. They list $XRPMAN by its issuer and currency hex — always confirm the exact token identity before trading.",
  verifyIdentity:
    "Before buying, verify the token against the exact issuer address and currency hex shown on this site. Impersonation tokens exist on every ledger.",
} as const;

// Clarifications about domains that are NOT trading terminals. Empty by
// default — add an entry only when a stale/lookalike domain needs to be
// explicitly called out.
export const buyRouteClarifications: string[] = [];
