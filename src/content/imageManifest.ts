// ─────────────────────────────────────────────────────────────
// Image slot LOCK — Phase 1.
// These slots are locked AGAINST THE REAL LAYOUTS: each entry is a
// MediaSlot that actually renders in a shipped page, measured at
// target breakpoints. Requirements are derived from site geometry,
// not guessed ahead of design. Mirrored into docs/IMAGE_MANIFEST.md
// and docs/IMAGE_BATCH_01_LOCK.md.
//
// Principles applied: fewer strong cinematic assets; imagery only
// where it adds real value; NO one-image-per-card; no duplicate
// scenes; HTML text over text baked into art; HUD/CSS decoration
// everywhere else.
//
// Final art is NOT generated yet: every `src` is null and every
// slot renders a deliberate HUD placeholder until an approved
// asset is committed at the exact repository path.
// ─────────────────────────────────────────────────────────────

export type AspectRatio =
  | "16/9"
  | "21/9"
  | "4/5"
  | "4/3"
  | "3/4"
  | "1/1"
  | "3/2";

export type AssetApprovalState =
  | "PLANNED"
  | "GENERATED"
  | "REVIEW"
  | "APPROVED"
  | "OPTIMIZED"
  | "LIVE"
  | "RETIRED";

export interface ImageTargetSpec {
  /** Intended rendered width at this breakpoint, in CSS px. */
  width: number;
  aspectRatio: AspectRatio;
}

export interface ImageSlotDef {
  /** Immutable manifest ID, e.g. "IMG-HOME-001". */
  id: string;
  /** Generation batch (1 = homepage + highest-priority pages). */
  batch: 1 | 2;
  route: string;
  section: string;
  alt: string;
  /** Where the important subject sits, so responsive crops don't clip it. */
  focalPoint: string;
  desktop: ImageTargetSpec;
  mobile: ImageTargetSpec;
  /** One source image can be cropped for both breakpoints (object-position). */
  responsiveCrop: boolean;
  /** Distinct desktop and mobile art is required (do not just crop). */
  separateArt: boolean;
  /** Literal Tailwind responsive aspect classes for the render container. */
  aspectClass: string;
  /** Exact repository path under /public once the asset is committed. */
  src: string | null;
  state: AssetApprovalState;
  note?: string;
}

type SlotInput = Omit<ImageSlotDef, "src" | "state"> &
  Partial<Pick<ImageSlotDef, "src" | "state">>;

const def = (s: SlotInput): ImageSlotDef => ({ src: null, state: "PLANNED", ...s });

const LOCKED_SLOTS: ImageSlotDef[] = [
  // ── Batch 01 — homepage + highest-priority public pages ────
  def({
    id: "IMG-HOME-001",
    batch: 1,
    route: "/",
    section: "hero (desktop)",
    alt: "XRPMan standing over a black-and-green liquidity city on the XRP Ledger",
    focalPoint: "character center-right; left third can crop for the side-by-side hero",
    desktop: { width: 640, aspectRatio: "16/9" },
    mobile: { width: 0, aspectRatio: "16/9" },
    responsiveCrop: false,
    separateArt: true,
    aspectClass: "aspect-video",
    note: "Desktop hero only (hidden below sm). Renders ~640px wide in a 2-col hero. Pairs with IMG-HOME-002.",
  }),
  def({
    id: "IMG-HOME-002",
    batch: 1,
    route: "/",
    section: "hero (mobile)",
    alt: "XRPMan centered hero portrait for mobile",
    focalPoint: "character centered, head in top 40%",
    desktop: { width: 0, aspectRatio: "4/5" },
    mobile: { width: 320, aspectRatio: "4/5" },
    responsiveCrop: false,
    separateArt: true,
    aspectClass: "aspect-[4/5]",
    note: "Mobile hero only (shown below sm, capped at max-w-xs ~320px). Pairs with IMG-HOME-001.",
  }),
  def({
    id: "IMG-HOME-005",
    batch: 1,
    route: "/",
    section: "builder story",
    alt: "RedCandleKiller building at a Louisiana-night workstation lit by green monitors",
    focalPoint: "builder at desk, center; symmetric enough to crop 3/2↔16/9",
    desktop: { width: 600, aspectRatio: "16/9" },
    mobile: { width: 640, aspectRatio: "3/2" },
    responsiveCrop: true,
    separateArt: false,
    aspectClass: "aspect-[3/2] sm:aspect-video",
  }),
  def({
    id: "IMG-HOME-008",
    batch: 1,
    route: "/ , /media",
    section: "media / creative universe",
    alt: "Creative-universe montage of comics, music, and art with no embedded text",
    focalPoint: "montage grid; center-weighted, edges croppable",
    desktop: { width: 600, aspectRatio: "16/9" },
    mobile: { width: 640, aspectRatio: "3/2" },
    responsiveCrop: true,
    separateArt: false,
    aspectClass: "aspect-[3/2] sm:aspect-video",
    note: "Reused as the /media page hero (full-width there).",
  }),
  def({
    id: "IMG-HOME-009",
    batch: 1,
    route: "/",
    section: "transparency",
    alt: "Ledger verification shield scene for transparency",
    focalPoint: "shield center; symmetrical",
    desktop: { width: 600, aspectRatio: "16/9" },
    mobile: { width: 640, aspectRatio: "3/2" },
    responsiveCrop: true,
    separateArt: false,
    aspectClass: "aspect-[3/2] sm:aspect-video",
  }),
  def({
    id: "IMG-HOME-004",
    batch: 1,
    route: "/buy",
    section: "buy routes hero",
    alt: "Two first-party gateway terminals for dexrpl.xyz and xrpldex.xyz",
    focalPoint: "two gateways balanced left/right; safe center for divider",
    desktop: { width: 1120, aspectRatio: "16/9" },
    mobile: { width: 640, aspectRatio: "3/2" },
    responsiveCrop: true,
    separateArt: false,
    aspectClass: "aspect-[3/2] sm:aspect-video",
  }),
  def({
    id: "IMG-TOKEN-007",
    batch: 1,
    route: "/token",
    section: "anti-impersonation",
    alt: "Anti-impersonation warning visual for the XRPMan token",
    focalPoint: "warning glyph center; symmetrical",
    desktop: { width: 600, aspectRatio: "16/9" },
    mobile: { width: 640, aspectRatio: "3/2" },
    responsiveCrop: true,
    separateArt: false,
    aspectClass: "aspect-[3/2] sm:aspect-video",
  }),
  def({
    id: "IMG-ECO-010",
    batch: 1,
    route: "/ecosystem",
    section: "unified ecosystem map",
    alt: "Unified map of the XRPMan build universe",
    focalPoint: "central hub; radiating nodes; center-weighted",
    desktop: { width: 1120, aspectRatio: "16/9" },
    mobile: { width: 640, aspectRatio: "3/2" },
    responsiveCrop: true,
    separateArt: false,
    aspectClass: "aspect-[3/2] sm:aspect-video",
  }),
  def({
    id: "IMG-WP-001",
    batch: 1,
    route: "/whitepaper",
    section: "cover",
    alt: "XRPMan whitepaper vision cover",
    focalPoint: "title-safe center; low detail (heading sits above it)",
    desktop: { width: 1120, aspectRatio: "21/9" },
    mobile: { width: 640, aspectRatio: "16/9" },
    responsiveCrop: true,
    separateArt: false,
    aspectClass: "aspect-video sm:aspect-[21/9]",
  }),
  def({
    id: "IMG-STORY-001",
    batch: 1,
    route: "/story",
    section: "timeline — Louisiana roots",
    alt: "Louisiana workshop at dusk transitioning from carpentry to night building",
    focalPoint: "workbench center; warm-to-green light shift",
    desktop: { width: 320, aspectRatio: "3/2" },
    mobile: { width: 640, aspectRatio: "4/3" },
    responsiveCrop: true,
    separateArt: false,
    aspectClass: "aspect-[4/3] sm:aspect-[3/2]",
    note: "Timeline thumbnail (~20rem column on desktop). Story opener → Batch 01.",
  }),

  // ── Batch 02 — remaining story timeline ────────────────────
  def({
    id: "IMG-STORY-004",
    batch: 2,
    route: "/story",
    section: "timeline — XRPMan launch",
    alt: "Symbolic XRPMan launch-era scene on the XRP Ledger",
    focalPoint: "character emerging; center",
    desktop: { width: 320, aspectRatio: "3/2" },
    mobile: { width: 640, aspectRatio: "4/3" },
    responsiveCrop: true,
    separateArt: false,
    aspectClass: "aspect-[4/3] sm:aspect-[3/2]",
  }),
  def({
    id: "IMG-STORY-009",
    batch: 2,
    route: "/story",
    section: "timeline — from token to ecosystem",
    alt: "Wallets, monitoring, comics, and music radiating from the XRPMan token",
    focalPoint: "token core center; tools around",
    desktop: { width: 320, aspectRatio: "3/2" },
    mobile: { width: 640, aspectRatio: "4/3" },
    responsiveCrop: true,
    separateArt: false,
    aspectClass: "aspect-[4/3] sm:aspect-[3/2]",
  }),
  def({
    id: "IMG-STORY-010",
    batch: 2,
    route: "/story",
    section: "timeline — present-day identity",
    alt: "Present-day dual identity of RedCandleKiller and XRPMan",
    focalPoint: "two-figure composition; balanced",
    desktop: { width: 320, aspectRatio: "3/2" },
    mobile: { width: 640, aspectRatio: "4/3" },
    responsiveCrop: true,
    separateArt: false,
    aspectClass: "aspect-[4/3] sm:aspect-[3/2]",
  }),
];

export const imageManifest: Record<string, ImageSlotDef> = Object.fromEntries(
  LOCKED_SLOTS.map((s) => [s.id, s]),
);

/** Ordered list, for the manifest doc and dev tooling. */
export const lockedSlots: ImageSlotDef[] = LOCKED_SLOTS;

export function getImageSlot(id: string): ImageSlotDef | undefined {
  return imageManifest[id];
}
