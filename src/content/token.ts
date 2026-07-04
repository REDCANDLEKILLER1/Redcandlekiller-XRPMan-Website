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

// Plain-language explanations for the token page. No market claims.
export const tokenExplainers = {
  issuer:
    "On the XRP Ledger, a token is defined by the account that issues it. The issuer address above is the only account that issues the real $XRPMAN. An address that looks similar but differs by even one character is a different token.",
  currencyHex:
    "XRPL currency codes longer than three characters are represented as a 40-character hexadecimal value. The hex above encodes “XRPMAN”. Wallets and interfaces should show this exact code for the real token.",
  trustline:
    "To hold $XRPMAN you set a trustline to the exact issuer and currency above. Confirm both values in your wallet before approving — a trustline to the wrong issuer is a trustline to an impersonator.",
  firstParty:
    "dexrpl.xyz and xrpldex.xyz are first-party terminals operated within the XRPMan ecosystem. Any other interface is third-party and carries its own risks and terms.",
  antiImpersonation:
    "XRPMan will never DM you asking for seeds, private keys, or payments. Names and tickers can be copied by anyone; the issuer address and currency hex together are the only proof of identity.",
  risk:
    "Digital assets are volatile and can lose value. Nothing on this site is financial advice, and no return, liquidity, or outcome is promised.",
} as const;
