// ─────────────────────────────────────────────────────────────
// SINGLE SOURCE OF TRUTH for XRPMan token identity.
// These identifiers are LOCKED. Do not edit, reformat, or
// duplicate them in components — always import from here.
// ─────────────────────────────────────────────────────────────

export const TOKEN_ISSUER = "rpCB8upQziQR6P5YbHnZZAqqTMePQ8pCTR" as const;

export const TOKEN_CURRENCY_HEX =
  "245852504D414E00000000000000000000000000" as const;

export const TOKEN_BRAND = "XRPMan" as const;

export const TOKEN_TICKER = "$XRPMAN" as const;

export const TOKEN_LEDGER = "XRP Ledger" as const;

/**
 * Dynamic token facts (supply, holders, trustlines, liquidity,
 * market cap) are intentionally NOT defined here. Per the master
 * plan they may only be published when live-fetched from a
 * verified source or date-stamped. Until then the UI must render
 * them as pending verification.
 */
export const tokenFacts = {
  launch: {
    label: "Launch date",
    // From the whitepaper planning source; flagged for verification
    // before it is presented as a confirmed fact.
    value: "January 21, 2025",
    verified: false,
  },
  supply: { label: "Total supply", value: null, verified: false },
  holders: { label: "Holders", value: null, verified: false },
  trustlines: { label: "Trustlines", value: null, verified: false },
  liquidity: { label: "Liquidity", value: null, verified: false },
  marketCap: { label: "Market cap", value: null, verified: false },
} as const;

export type TokenFactKey = keyof typeof tokenFacts;

export const PENDING_VERIFICATION_LABEL = "Pending verification" as const;
