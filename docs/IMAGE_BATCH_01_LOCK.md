# XRPMan — Image Batch 01 LOCK (Phase 1)

Status: **LOCKED against real layouts** (measured at target breakpoints).
Source of truth: `src/content/imageManifest.ts` (`lockedSlots`).
Do not generate final art until the owner approves this lock.

These specifications were derived from the actual shipped page geometry
(content → layout → responsive QA → lock), not guessed ahead of design.
Breakpoints checked: 360, 390, 768, 1440 px. No horizontal overflow at any
width. Every slot currently renders a HUD "Artwork pending" placeholder.

## Conventions

- **Responsive crop**: one source image, cropped for both breakpoints via CSS
  `object-fit: cover` + focal point. **Separate art**: distinct desktop and
  mobile source images are required.
- **Rendered width** is the approximate CSS px the slot occupies in-layout
  (not the source resolution). Generate source art at **~2× the largest
  rendered width** for retina, then optimize.
- Aspect ratios are the *rendered container* ratios. All UI copy is HTML —
  **do not bake text into the art.**

## Batch 01 — homepage + highest-priority public pages (10 assets)

| # | ID | Route | Section | Desktop (render) | Mobile (render) | Crop strategy | Focal point |
|---|----|-------|---------|------------------|-----------------|---------------|-------------|
| 1 | IMG-HOME-001 | `/` | Hero (desktop) | ~640 px · 16/9 | hidden < sm | **Separate art** (pairs w/ 002) | Character center-right; left third croppable behind headline |
| 2 | IMG-HOME-002 | `/` | Hero (mobile) | hidden ≥ sm | ~320 px · 4/5 | **Separate art** (pairs w/ 001) | Character centered, head in top 40% |
| 3 | IMG-HOME-005 | `/` | Builder story | ~600 px · 16/9 | full · 3/2 | Responsive crop | Builder at desk, center |
| 4 | IMG-HOME-008 | `/`, `/media` | Creative-universe montage | ~600 px · 16/9 (full on /media) | full · 3/2 | Responsive crop | Montage grid, center-weighted, **no text** |
| 5 | IMG-HOME-009 | `/` | Transparency | ~600 px · 16/9 | full · 3/2 | Responsive crop | Shield center, symmetrical |
| 6 | IMG-HOME-004 | `/buy` | Buy-routes hero | ~1120 px · 16/9 | full · 3/2 | Responsive crop | Two gateways balanced L/R; safe center divider |
| 7 | IMG-TOKEN-007 | `/token` | Anti-impersonation | ~600 px · 16/9 | full · 3/2 | Responsive crop | Warning glyph center, symmetrical |
| 8 | IMG-ECO-010 | `/ecosystem` | Unified ecosystem map | ~1120 px · 16/9 | full · 3/2 | Responsive crop | Central hub, radiating nodes, center-weighted |
| 9 | IMG-WP-001 | `/whitepaper` | Cover | ~1120 px · 21/9 | full · 16/9 | Responsive crop | Title-safe center, low detail (heading overlays) |
| 10 | IMG-STORY-001 | `/story` | Timeline — Louisiana roots | ~320 px · 3/2 | full · 4/3 | Responsive crop | Workbench center; warm→green light shift |

## Batch 02 — remaining story timeline (3 assets)

| # | ID | Route | Section | Desktop (render) | Mobile (render) | Crop strategy | Focal point |
|---|----|-------|---------|------------------|-----------------|---------------|-------------|
| 11 | IMG-STORY-004 | `/story` | XRPMan launch | ~320 px · 3/2 | full · 4/3 | Responsive crop | Character emerging, center |
| 12 | IMG-STORY-009 | `/story` | Token → ecosystem | ~320 px · 3/2 | full · 4/3 | Responsive crop | Token core center, tools around |
| 13 | IMG-STORY-010 | `/story` | Present-day identity | ~320 px · 3/2 | full · 4/3 | Responsive crop | Two-figure composition, balanced |

## Palette / style (all assets)

- Black / near-black base, `#00FF00` primary accent, restrained graphite,
  white reserved for UI (not art). Cinematic, HUD-flavored, not cluttered.
- Text-free. Preserve XRPMan character continuity from approved references.

## Notes for the generator

- Only **two** slots need separate desktop/mobile art (the hero pair,
  IMG-HOME-001 / IMG-HOME-002). Every other slot is a single source cropped
  responsively — provide a composition that survives a 3/2 ↔ 16/9 (and, for
  the whitepaper cover, 16/9 ↔ 21/9) crop at the stated focal point.
- The four story thumbnails share one visual language (small, ~320 px on
  desktop) — keep subjects centered and readable at thumbnail scale.
