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
// Batch 01 (10 slots) and Batch 02 (3 story thumbnails) are both LIVE:
// approved WebP committed under /public/assets/images and wired via
// `src`. Every locked slot now renders real art; the HUD placeholder
// only shows for an unknown/misconfigured id. PNG masters are archived
// at assets/originals/batch-01 and assets/originals/batch-02.
//
// EXCEPTION — the homepage primary hero is a dedicated full-bleed
// branded asset (IMG-HOME-HERO,
// /assets/images/IMG-HOME-HERO__xrpman-redcandlekiller__1717x916.webp,
// PNG master at assets/originals/hero). Unlike the aspect-locked slots
// below it carries its own baked XRPMAN / RedCandleKiller branding, so
// it is rendered directly in src/app/page.tsx (with an sr-only <h1> for
// accessibility) rather than through a MediaSlot. The former hero slots
// IMG-HOME-001/002 are retained but superseded on the homepage.
// ─────────────────────────────────────────────────────────────

const IMG = "/assets/images";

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
  /**
   * CSS object-position for the rendered image, derived from the approved
   * focal point (e.g. "72% 50%"). Omitted = centered ("50% 50%"), which is
   * the object-cover default. Set only when the subject is off-center so
   * responsive crops never clip it.
   */
  objectPosition?: string;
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
    objectPosition: "72% 50%",
    src: `${IMG}/IMG-HOME-001__homepage-desktop-hero__1280x720.webp`,
    state: "LIVE",
    note: "SUPERSEDED on the homepage by the full-bleed branded hero (IMG-HOME-HERO, rendered directly in src/app/page.tsx). Asset retained for reference/reuse.",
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
    objectPosition: "78% 45%",
    src: `${IMG}/IMG-HOME-002__homepage-mobile-hero__720x900.webp`,
    state: "LIVE",
    note: "SUPERSEDED on the homepage by the full-bleed branded hero (IMG-HOME-HERO). The new hero is one responsive image at every breakpoint, so this mobile variant is no longer rendered. Asset retained for reference/reuse.",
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
    objectPosition: "47% 50%",
    src: `${IMG}/IMG-HOME-005__builder-story-wide__1200x675.webp`,
    state: "LIVE",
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
    src: `${IMG}/IMG-HOME-008__creative-universe-wide__2176x1224.webp`,
    state: "LIVE",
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
    objectPosition: "47% 50%",
    src: `${IMG}/IMG-HOME-009__transparency-shield-wide__1200x675.webp`,
    state: "LIVE",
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
    src: `${IMG}/IMG-HOME-004__buy-routes-twin-gateways__2176x1224.webp`,
    state: "LIVE",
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
    src: `${IMG}/IMG-TOKEN-007__anti-impersonation-shield__1200x675.webp`,
    state: "LIVE",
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
    src: `${IMG}/IMG-ECO-010__ecosystem-map-wide__2176x1224.webp`,
    state: "LIVE",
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
    src: `${IMG}/IMG-WP-001__whitepaper-vision-cover__1600x686.webp`,
    state: "LIVE",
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
    src: `${IMG}/IMG-STORY-001__louisiana-roots-workshop__720x480.webp`,
    state: "LIVE",
    note: "Small timeline thumbnail. Story opener → Batch 01.",
  }),

  // ── Batch 02 — remaining story timeline ────────────────────
  def({
    id: "IMG-STORY-004",
    batch: 2,
    route: "/story",
    section: "timeline — XRPMan launch",
    alt: "XRPMan striding forward through a vast green XRP Ledger network city at launch",
    focalPoint: "character emerging on the right; keep figure in frame when cropped",
    desktop: { renderedWidth: 320, aspectRatio: "3/2" },
    mobile: { renderedWidth: 334, aspectRatio: "4/3" },
    sourceDimensions: { width: 720, height: 480 },
    sourceAspectRatio: "3/2",
    responsiveCrop: true,
    separateArt: false,
    aspectClass: "aspect-[4/3] sm:aspect-[3/2]",
    objectPosition: "72% 50%",
    src: `${IMG}/IMG-STORY-004__xrpman-launch__720x480.webp`,
    state: "LIVE",
    note: "Batch 02 (source B2-06). Figure sits right-of-center; object-position keeps it framed on the 4/3 mobile crop.",
  }),
  def({
    id: "IMG-STORY-009",
    batch: 2,
    route: "/story",
    section: "timeline — from token to ecosystem",
    alt: "XRPMan centered as wallets, monitoring, comics, music, and game tools radiate from the token core",
    focalPoint: "token core center; tools around",
    desktop: { renderedWidth: 320, aspectRatio: "3/2" },
    mobile: { renderedWidth: 334, aspectRatio: "4/3" },
    sourceDimensions: { width: 720, height: 480 },
    sourceAspectRatio: "3/2",
    responsiveCrop: true,
    separateArt: false,
    aspectClass: "aspect-[4/3] sm:aspect-[3/2]",
    src: `${IMG}/IMG-STORY-009__token-to-ecosystem__720x480.webp`,
    state: "LIVE",
    note: "Batch 02 (source B2-02). Centered composition; crops cleanly both ways.",
  }),
  def({
    id: "IMG-STORY-010",
    batch: 2,
    route: "/story",
    section: "timeline — present-day identity",
    alt: "XRPMan as the present-day builder-creator in a workshop above the green XRP Ledger city",
    focalPoint: "builder figure center-right; workshop with ledger city and comics",
    desktop: { renderedWidth: 320, aspectRatio: "3/2" },
    mobile: { renderedWidth: 334, aspectRatio: "4/3" },
    sourceDimensions: { width: 720, height: 480 },
    sourceAspectRatio: "3/2",
    responsiveCrop: true,
    separateArt: false,
    aspectClass: "aspect-[4/3] sm:aspect-[3/2]",
    objectPosition: "58% 50%",
    src: `${IMG}/IMG-STORY-010__present-day-identity__720x480.webp`,
    state: "LIVE",
    note: "Batch 02 (source B2-03). Single builder-creator figure (not the earlier two-figure concept); object-position keeps it framed.",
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
