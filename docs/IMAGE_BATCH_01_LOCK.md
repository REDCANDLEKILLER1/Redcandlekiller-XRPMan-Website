# XRPMan — Image Batch 01 LOCK (Phase 1)

Status: **LOCKED + LIVE** — all 10 Batch 01 assets integrated (2026-07-06).
Source of truth: `src/content/imageManifest.ts` (`lockedSlots`).

Derived from actual shipped page geometry (content → layout → responsive QA →
lock), not guessed ahead of design. Breakpoints checked: 360, 390, 768,
1440 px — no horizontal overflow at any width, before or after wiring. All 10
Batch 01 slots now render approved WebP; the 3 Batch 02 story thumbnails still
render the HUD "Artwork pending" placeholder.

## Integration record (2026-07-06)

- Approved WebP committed to `public/assets/images/` (filenames + IDs
  preserved). PNG masters archived at `assets/originals/batch-01/` (kept, not
  served). Optimized payload ~2.5 MB for all 10.
- Lazy-loading: only the homepage hero pair (IMG-HOME-001 desktop /
  IMG-HOME-002 mobile) is eager (`priority`); every other slot is
  `loading="lazy"`. The `/buy` hero's earlier `priority` was removed.
- Focal points honored via CSS `object-position` on off-center art
  (IMG-HOME-001 `72% 50%`, IMG-HOME-002 `78% 45%`, IMG-HOME-005 /
  IMG-HOME-009 `47% 50%`); all others centered. No section moved; container
  aspect ratios unchanged → no CLS.
- QA: desktop 1440 / tablet 768 / mobile 390 screenshots captured for every
  route; all wired images load and crop correctly at their focal points.

## Width / size model (read this)

Three numbers, do not confuse them:

- **Rendered width** = the MEASURED CSS px the slot occupies in the layout at a
  representative breakpoint (**desktop = 1440 px**, **mobile = 390 px**).
  `0`/"hidden" means the slot is **not rendered** at that breakpoint (a hero
  variant hidden on the other size).
- **Source canvas (W × H)** = the EXACT pixel dimensions to **generate at**.
  This is the canonical source; it is the **widest** required layout aspect so
  narrower/taller responsive containers crop horizontally at the focal point.
  **Generate at exactly these dimensions.**

Other conventions:

- **Responsive crop**: one source image, cropped for both breakpoints via CSS
  `object-fit: cover` + focal point. **Separate art**: distinct desktop and
  mobile source images are required (only the hero pair).
- Aspect ratios are the *rendered container* ratios. All UI copy is HTML —
  **do not bake text into the art.**

## Batch 01 — homepage + highest-priority public pages (10 assets) — ✅ LIVE

| # | ID | Route | Section | Desktop render | Mobile render | **Source canvas (W×H)** | Crop | Focal point |
|---|----|-------|---------|----------------|---------------|-------------------------|------|-------------|
| 1 | IMG-HOME-001 | `/` | Hero (desktop) | 524 px · 16/9 | hidden | **1280 × 720** (16/9) | Separate art (w/ 002) | Character center-right; left third croppable |
| 2 | IMG-HOME-002 | `/` | Hero (mobile) | hidden | 320 px · 4/5 | **720 × 900** (4/5) | Separate art (w/ 001) | Character centered, head top 40% |
| 3 | IMG-HOME-005 | `/` | Builder story | 524 px · 16/9 | 358 px · 3/2 | **1200 × 675** (16/9) | Responsive | Builder at desk, center |
| 4 | IMG-HOME-008 | `/`, `/media` | Creative montage | 1088 px · 16/9 (full on /media; ~524 on home) | 358 px · 3/2 | **2176 × 1224** (16/9) | Responsive | Montage grid, center, **no text** |
| 5 | IMG-HOME-009 | `/` | Transparency | 524 px · 16/9 | 358 px · 3/2 | **1200 × 675** (16/9) | Responsive | Shield center, symmetrical |
| 6 | IMG-HOME-004 | `/buy` | Buy-routes hero | 1088 px · 16/9 | 358 px · 3/2 | **2176 × 1224** (16/9) | Responsive | Two gateways L/R; safe center divider |
| 7 | IMG-TOKEN-007 | `/token` | Anti-impersonation | 524 px · 16/9 | 358 px · 3/2 | **1200 × 675** (16/9) | Responsive | Warning glyph center, symmetrical |
| 8 | IMG-ECO-010 | `/ecosystem` | Ecosystem map | 1088 px · 16/9 | 358 px · 3/2 | **2176 × 1224** (16/9) | Responsive | Central hub, radiating nodes |
| 9 | IMG-WP-001 | `/whitepaper` | Cover | 792 px · 21/9 | 358 px · 16/9 | **1600 × 686** (21/9) | Responsive | Title-safe center, low detail |
| 10 | IMG-STORY-001 | `/story` | Timeline — Louisiana roots | 320 px · 3/2 | 334 px · 4/3 | **720 × 480** (3/2) | Responsive | Workbench center; warm→green light |

## Batch 02 — remaining story timeline (3 assets) — ✅ LIVE (2026-07-06)

| # | ID | Route | Section | Desktop render | Mobile render | **Source canvas (W×H)** | Crop | Focal point | Source |
|---|----|-------|---------|----------------|---------------|-------------------------|------|-------------|--------|
| 11 | IMG-STORY-004 | `/story` | XRPMan launch | 320 px · 3/2 | 334 px · 4/3 | **720 × 480** (3/2) | Responsive · `object-position 72% 50%` | Figure striding forward, right-of-center | B2-06 |
| 12 | IMG-STORY-009 | `/story` | Token → ecosystem | 320 px · 3/2 | 334 px · 4/3 | **720 × 480** (3/2) | Responsive · centered | Token core center, tools radiating | B2-02 |
| 13 | IMG-STORY-010 | `/story` | Present-day identity | 320 px · 3/2 | 334 px · 4/3 | **720 × 480** (3/2) | Responsive · `object-position 58% 50%` | Builder-creator center-right in workshop | B2-03 |

### Batch 02 integration record (2026-07-06)

Delivered from the 6-asset Batch 02 pack; the 3 above fill the remaining
story-timeline slots. **No layout change** — same MediaSlot system, same
720 × 480 source canvas, container aspects unchanged (no CLS). Every locked
slot (13/13) is now LIVE; the HUD placeholder no longer renders anywhere.

- Served WebP: `public/assets/images/IMG-STORY-00{4,9},010__*__720x480.webp`
  (~284 KB total). PNG masters for all 6 pack assets archived at
  `assets/originals/batch-02/` (kept, not served).
- Off-center figures framed via CSS `object-position` (STORY-004 `72% 50%`,
  STORY-010 `58% 50%`); STORY-009 is centered.
- **Not wired (3 of 6):** `B2-01 launch-ledger-activation` (readable
  "XRPL"/"LEDGER ACTIVE" text — NEEDS_REVIEW, violates text-free rule);
  `B2-04 security-trust` and `B2-05 vision-future` (approved but map only to
  sections without an existing image slot — wiring them would add new slots
  = a layout change, deliberately deferred). Held for a future
  owner/GPT-planned section pass.
- QA: `/story` at 1440 / 768 / 390 — all three new images load and stay
  framed; no horizontal overflow at 360 / 390 / 768 / 1440.

## Palette / style (all assets)

- Black / near-black base, `#00FF00` primary accent, restrained graphite,
  white reserved for UI (not art). Cinematic, HUD-flavored, not cluttered.
- Text-free. Preserve XRPMan character continuity from approved references.

## Notes for the generator

- Only **two** slots need separate desktop/mobile art (the hero pair,
  IMG-HOME-001 / IMG-HOME-002). Every other slot is one source cropped
  responsively — provide a composition that survives a 3/2 ↔ 16/9 (and, for the
  whitepaper cover, 16/9 ↔ 21/9) crop at the stated focal point.
- Generate at the exact **Source canvas (W×H)** column; the rendered widths are
  only there to show how small/large each asset actually appears in the built
  site. Source canvas mirrors `sourceDimensions` in
  `src/content/imageManifest.ts` (the machine-readable source of truth).
- The four story thumbnails share one visual language and render small
  (~320 px). Keep subjects centered and readable at thumbnail scale.
