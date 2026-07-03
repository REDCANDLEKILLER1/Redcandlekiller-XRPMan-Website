// ─────────────────────────────────────────────────────────────
// Central site configuration. Copy corrections happen here, not
// inside page components.
// ─────────────────────────────────────────────────────────────

export const APP_VERSION = "0.1.0-phase-0" as const;

export const site = {
  name: "XRPMan",
  creator: "RedCandleKiller",
  domainPlaceholder: "Official domain — pending owner confirmation",
  tagline: "Built on the ledger. Forged at night.",
  description:
    "The official home of XRPMan by RedCandleKiller — verified token identity, builder story, ecosystem, apps, media, and transparency on the XRP Ledger.",
  mission:
    "XRPMan is the center of a builder-led ecosystem on the XRP Ledger: software tools, creative IP, community, and token utility that are judged by what is actually built and shipped.",
  primaryCta: { label: "Buy $XRPMAN", href: "/buy" },
  secondaryCta: { label: "Explore Ecosystem", href: "/ecosystem" },
} as const;

export type NavItem = { label: string; href: string };

// Top navigation — order is locked by the Phase 0 brief.
export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Token", href: "/token" },
  { label: "Buy", href: "/buy" },
  { label: "Story", href: "/story" },
  { label: "Ecosystem", href: "/ecosystem" },
  { label: "Apps", href: "/apps" },
  { label: "Media", href: "/media" },
  { label: "Whitepaper", href: "/whitepaper" },
  { label: "Transparency", href: "/transparency" },
  { label: "Community", href: "/community" },
];

// Reachable from the footer and the header settings icon, not the
// primary navigation row.
export const utilityNav: NavItem[] = [
  { label: "Contact", href: "/contact" },
  { label: "Settings", href: "/settings" },
  { label: "Legal", href: "/legal" },
];

export const footerDisclaimer =
  "XRPMan is a community and builder project on the XRP Ledger. Nothing on this site is financial advice. Digital assets are volatile and may lose value. Always verify the exact issuer address and currency hex before setting a trustline or trading." as const;
