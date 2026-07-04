// ─────────────────────────────────────────────────────────────
// Image slot manifest — mirrors docs/IMAGE_MANIFEST.md.
// Final art is generated later in batches of 10. Every slot has
// a stable immutable manifest ID; when an approved asset is
// committed, set `src` to its exact repository path. Components
// never hardcode image paths — they reference manifest IDs.
// ─────────────────────────────────────────────────────────────

export type AspectRatio = "16/9" | "4/5" | "1/1" | "3/4" | "21/9";

export type AssetApprovalState =
  | "PLANNED"
  | "GENERATED"
  | "REVIEW"
  | "APPROVED"
  | "OPTIMIZED"
  | "LIVE"
  | "RETIRED";

export interface ImageSlotDef {
  /** Immutable manifest ID, e.g. "IMG-HOME-001". */
  id: string;
  route: string;
  section: string;
  aspectRatio: AspectRatio;
  alt: string;
  /** Exact repository path under /public once the asset is committed. */
  src: string | null;
  state: AssetApprovalState;
}

const slot = (
  id: string,
  route: string,
  section: string,
  aspectRatio: AspectRatio,
  alt: string,
): ImageSlotDef => ({ id, route, section, aspectRatio, alt, src: null, state: "PLANNED" });

export const imageManifest: Record<string, ImageSlotDef> = Object.fromEntries(
  [
    // Batch 01 — Homepage foundation
    slot("IMG-HOME-001", "/", "hero", "16/9", "XRPMan standing in a liquidity city rendered in black and green"),
    slot("IMG-HOME-002", "/", "hero-mobile", "4/5", "XRPMan centered hero for mobile"),
    slot("IMG-HOME-003", "/", "token-identity", "1/1", "Glowing X ledger seal token verification visual"),
    slot("IMG-HOME-004", "/", "buy-routes", "16/9", "Two gateway terminals representing dexrpl.xyz and xrpldex.xyz"),
    slot("IMG-HOME-005", "/", "story", "16/9", "Builder at a workstation on a Louisiana night with green monitors"),
    slot("IMG-HOME-006", "/", "ecosystem", "16/9", "Ecosystem constellation map"),
    slot("IMG-HOME-007", "/", "apps", "16/9", "Abstract HUD background for the apps grid"),
    slot("IMG-HOME-008", "/", "media", "16/9", "Creative universe montage without embedded text"),
    slot("IMG-HOME-009", "/", "transparency", "16/9", "Transparency shield and ledger verification scene"),
    slot("IMG-HOME-010", "/", "whitepaper-cta", "16/9", "Future ledger horizon for the whitepaper call to action"),
    // Batch 02 — Story and history
    slot("IMG-STORY-001", "/story", "roots", "16/9", "Louisiana workshop transitioning from carpentry to night building"),
    slot("IMG-STORY-004", "/story", "launch", "16/9", "Symbolic XRPMan launch-era scene"),
    slot("IMG-STORY-009", "/story", "evolution", "16/9", "Wallet and tool builder evolution"),
    slot("IMG-STORY-010", "/story", "identity", "16/9", "Present-day RedCandleKiller and XRPMan dual identity"),
    // Batch 03 — Token and buying
    slot("IMG-TOKEN-001", "/token", "issuer-seal", "1/1", "Verified issuer seal"),
    slot("IMG-TOKEN-007", "/token", "anti-impersonation", "16/9", "Anti-impersonation warning visual"),
    // Batch 04 — Ecosystem
    slot("IMG-ECO-001", "/ecosystem", "shadowwatch", "16/9", "ShadowWatch monitoring visual"),
    slot("IMG-ECO-002", "/ecosystem", "multiwallet", "16/9", "Multiwallet suite visual"),
    slot("IMG-ECO-003", "/ecosystem", "dex-tooling", "16/9", "Token terminal and DEX tooling visual"),
    slot("IMG-ECO-004", "/ecosystem", "nft-player", "16/9", "NFT Player visual"),
    slot("IMG-ECO-005", "/ecosystem", "comics", "16/9", "Comics platform visual"),
    slot("IMG-ECO-006", "/ecosystem", "music", "16/9", "Music and media visual"),
    slot("IMG-ECO-007", "/ecosystem", "striker", "16/9", "Striker system visual"),
    slot("IMG-ECO-008", "/ecosystem", "atix", "16/9", "ATIX relationship visual"),
    slot("IMG-ECO-009", "/ecosystem", "coded", "16/9", "CODED game universe visual"),
    slot("IMG-ECO-010", "/ecosystem", "map", "16/9", "Unified ecosystem map"),
    // Batch 05 — Whitepaper
    slot("IMG-WP-001", "/whitepaper", "cover", "16/9", "Whitepaper vision cover"),
  ].map((s) => [s.id, s]),
);

export function getImageSlot(id: string): ImageSlotDef | undefined {
  return imageManifest[id];
}
