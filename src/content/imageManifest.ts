// ─────────────────────────────────────────────────────────────
// Image slot LOCK — Phase 1.
// Slots are locked AGAINST THE REAL LAYOUTS: each entry is a
// MediaSlot that actually renders in a shipped page, measured at
// representative breakpoints (mobile 390 px, desktop 1440 px).
// Mirrored into docs/IMAGE_MANIFEST.md and docs/IMAGE_BATCH_01_LOCK.md.
//
// Width/size model (fixed per Phase 1 audit):
//   desktop.renderedWidth / mobile.renderedWidth = MEASURED CSS px the
//     slot occupies at that breakpoint. 0 = not rendered there.
//   sourceDimensions = EXACT canonical source canvas (width × height, px)
//     to generate against. Canvas = the WIDEST required layout aspect, so
//     narrower/taller responsive containers crop horizontally at the
//     focal point. This is the number the generator uses.
// Aspect ratios are the rendered-container ratios.
//
// Principles: fewer strong cinematic assets; imagery only where it
// adds value; NO one-image-per-card; no duplicate scenes; HTML text
// over baked-in text; HUD/CSS decoration everywhere else.
//
// Final art is NOT generated yet: every `src` is null and every slot
// renders a HUD placeholder until an approved asset is committed.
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
  /** MEASURED rendered width in CSS px at this breakpoint. 0 = hidden. */
  renderedWidth: number;
  aspectRatio: AspectRatio;
}

export interface SourceDimensions {
  /** Exact source canvas width in px. */
  width: number;
  /** Exact source canvas height in px. */
  height: number;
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
  /** Measured at desktop 1440 px. */
  desktop: ImageTargetSpec;
  /** Measured at mobile 390 px. */
  mobile: ImageTargetSpec;
  /** Exact canonical source canvas to generate against. */
  sourceDimensions: SourceDimensions;
  /** The rendered container aspect the source canvas matches (widest). */
  sourceAspectRatio: AspectRatio;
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
    focalPoint: "character center-right; left third croppable behind headline",
    desktop: { renderedWidth: 524, aspectRatio: "16/9" },
    mobile: { renderedWidth: 0, aspectRatio: "16/9" },
    sourceDimensions: { width: 1280, height: 720 },
    sourceAspectRatio: "16/9",
    responsiveCrop: false,
    separateArt: true,
    aspectClass: "aspect-video",
    note: "Desktop hero only (hidden below sm). Pairs with IMG-HOME-002.",
  }),
  def({
    id: "IMG-HOME-002",
    batch: 1,
    route: "/",
    section: "hero (mobile)",
    alt: "XRPMan centered hero portrait for mobile",
    focalPoint: "character centered, head in top 40%",
    desktop: { renderedWidth: 0, aspectRatio: "4/5" },
    mobile: { renderedWidth: 320, aspectRatio: "4/5" },
    sourceDimensions: { width: 720, height: 900 },
    sourceAspectRatio: "4/5",
    responsiveCrop: false,
    separateArt: true,
    aspectClass: "aspect-[4/5]",
    note: "Mobile hero only (shown below sm, capped at 320px). Pairs with IMG-HOME-001.",
  }),
  def({
    id: "IMG-HOME-005",
    batch: 1,
    route: "/",
    section: "builder story",
    alt: "RedCandleKiller building at a Louisiana-night workstation lit by green monitors",
    focalPoint: "builder at desk, center; survives 3/2↔16/9 crop",
    desktop: { renderedWidth: 524, aspectRatio: "16/9" },
    mobile: { renderedWidth: 358, aspectRatio: "3/2" },
    sourceDimensions: { width: 1200, height: 675 },
    sourceAspectRatio: "16/9",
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
    desktop: { renderedWidth: 1088, aspectRatio: "16/9" },
    mobile: { renderedWidth: 358, aspectRatio: "3/2" },
    sourceDimensions: { width: 2176, height: 1224 },
    sourceAspectRatio: "16/9",
    responsiveCrop: true,
    separateArt: false,
    aspectClass: "aspect-[3/2] sm:aspect-video",
    note: "Full-width on /media (1088px); ~524px in the homepage 2-col media section. Sized for the larger context.",
  }),
  def({
    id: "IMG-HOME-009",
    batch: 1,
    route: "/",
    section: "transparency",
    alt: "Ledger verification shield scene for transparency",
    focalPoint: "shield center; symmetrical",
    desktop: { renderedWidth: 524, aspectRatio: "16/9" },
    mobile: { renderedWidth: 358, aspectRatio: "3/2" },
    sourceDimensions: { width: 1200, height: 675 },
    sourceAspectRatio: "16/9",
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
    desktop: { renderedWidth: 1088, aspectRatio: "16/9" },
    mobile: { renderedWidth: 358, aspectRatio: "3/2" },
    sourceDimensions: { width: 2176, height: 1224 },
    sourceAspectRatio: "16/9",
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
    desktop: { renderedWidth: 524, aspectRatio: "16/9" },
    mobile: { renderedWidth: 358, aspectRatio: "3/2" },
    sourceDimensions: { width: 1200, height: 675 },
    sourceAspectRatio: "16/9",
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
    desktop: { renderedWidth: 1088, aspectRatio: "16/9" },
    mobile: { renderedWidth: 358, aspectRatio: "3/2" },
    sourceDimensions: { width: 2176, height: 1224 },
    sourceAspectRatio: "16/9",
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
    desktop: { renderedWidth: 792, aspectRatio: "21/9" },
    mobile: { renderedWidth: 358, aspectRatio: "16/9" },
    sourceDimensions: { width: 1600, height: 686 },
    sourceAspectRatio: "21/9",
    responsiveCrop: true,
    separateArt: false,
    aspectClass: "aspect-video sm:aspect-[21/9]",
    note: "Canonical canvas is the widest (21/9); the 16/9 mobile container crops the sides.",
  }),
  def({
    id: "IMG-STORY-001",
    batch: 1,
    route: "/story",
    section: "timeline — Louisiana roots",
    alt: "Louisiana workshop at dusk transitioning from carpentry to night building",
    focalPoint: "workbench center; warm-to-green light shift",
    desktop: { renderedWidth: 320, aspectRatio: "3/2" },
    mobile: { renderedWidth: 334, aspectRatio: "4/3" },
    sourceDimensions: { width: 720, height: 480 },
    sourceAspectRatio: "3/2",
    responsiveCrop: true,
    separateArt: false,
    aspectClass: "aspect-[4/3] sm:aspect-[3/2]",
    note: "Small timeline thumbnail. Story opener → Batch 01.",
  }),

  // ── Batch 02 — remaining story timeline ────────────────────
  def({
    id: "IMG-STORY-004",
    batch: 2,
    route: "/story",
    section: "timeline — XRPMan launch",
    alt: "Symbolic XRPMan launch-era scene on the XRP Ledger",
    focalPoint: "character emerging; center",
    desktop: { renderedWidth: 320, aspectRatio: "3/2" },
    mobile: { renderedWidth: 334, aspectRatio: "4/3" },
    sourceDimensions: { width: 720, height: 480 },
    sourceAspectRatio: "3/2",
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
    desktop: { renderedWidth: 320, aspectRatio: "3/2" },
    mobile: { renderedWidth: 334, aspectRatio: "4/3" },
    sourceDimensions: { width: 720, height: 480 },
    sourceAspectRatio: "3/2",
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
    desktop: { renderedWidth: 320, aspectRatio: "3/2" },
    mobile: { renderedWidth: 334, aspectRatio: "4/3" },
    sourceDimensions: { width: 720, height: 480 },
    sourceAspectRatio: "3/2",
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
