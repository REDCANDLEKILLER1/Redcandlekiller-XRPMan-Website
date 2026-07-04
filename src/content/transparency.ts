// ─────────────────────────────────────────────────────────────
// Transparency content. The site should be unusually clear about
// what is current, in build, experimental, or future direction,
// and what is verified vs. pending.
// ─────────────────────────────────────────────────────────────

export interface DisclosureItem {
  title: string;
  body: string;
}

/** Official first-party domains that ARE operated by the ecosystem. */
export const officialDomains: { name: string; url: string; role: string }[] = [
  {
    name: "dexrpl.xyz",
    url: "https://dexrpl.xyz",
    role: "First-party XRPL trading terminal",
  },
  {
    name: "xrpldex.xyz",
    url: "https://xrpldex.xyz",
    role: "First-party XRPL DEX interface",
  },
];

/** Domains people may expect to be official but are NOT the terminal. */
export const domainClarifications: DisclosureItem[] = [
  {
    title: "RedCandleKiller.xyz is not the token terminal",
    body: "That domain has changed and is no longer the trading interface. Use the first-party terminals listed above.",
  },
];

export const scamWarnings: DisclosureItem[] = [
  {
    title: "Verify the exact token identity",
    body: "Anyone can copy a name or ticker. The issuer address and currency hex together are the only proof of the real $XRPMAN — confirm both before setting a trustline or trading.",
  },
  {
    title: "XRPMan will never DM you for secrets",
    body: "No one from XRPMan will ask for your seed, private key, or a payment to “verify”, “unlock”, or “migrate” anything. Those requests are scams.",
  },
  {
    title: "First-party vs third-party",
    body: "Only dexrpl.xyz and xrpldex.xyz are first-party. Any other interface is third-party and carries its own risks and terms.",
  },
];

export const dynamicStatDisclosures: DisclosureItem[] = [
  {
    title: "Market and supply figures",
    body: "Market cap, holder counts, trustline counts, liquidity, and supply allocation are not published here unless they are live-fetched from a verified source or clearly date-stamped. Until then they read as pending verification.",
  },
  {
    title: "Wallet and allocation disclosures",
    body: "Wallet and treasury/allocation disclosures are pending a fresh factual audit and will be published only after verification — never estimated.",
  },
];

export const softwareStatusDisclosure: DisclosureItem = {
  title: "Software status",
  body: "Every product carries an exact status — LIVE, BETA, TESTNET, ACTIVE BUILD, EXPERIMENT, FUTURE OPTION, or ARCHIVED. Nothing is presented as live unless verified, and planned capabilities are always separated from current ones. No custody, signing, or live-mainnet capability is claimed unless verified.",
};
