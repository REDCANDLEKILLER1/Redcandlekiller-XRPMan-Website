# XRPMan — Image Batch 01 LOCK (Phase 1)

Status: **LOCKED against real layouts** (measured at target breakpoints).
Source of truth: `src/content/imageManifest.ts` (`lockedSlots`).
Do not generate final art until the owner approves this lock.

Derived from actual shipped page geometry (content → layout → responsive QA →
lock), not guessed ahead of design. Breakpoints checked: 360, 390, 768,
1440 px — no horizontal overflow at any width. Every slot currently renders a
HUD "Artwork pending" placeholder.

## Width model (read this)

Two different numbers, do not confuse them:

- **Rendered width** = the MEASURED CSS px the slot occupies in the layout at a
  representative breakpoint (**desktop = 1440 px**, **mobile = 390 px**).
  `0` means the slot is **not rendered** at that breakpoint (a hero variant
  hidden on the other size).
- **Source width** = the recommended **generation** width in px for the source
  art (≈2× the largest rendered width, for retina + the widest context). This
  is what you actually generate at.

Other conventions:

- **Responsive crop**: one source image, cropped for both breakpoints via CSS
  `object-fit: cover` + focal point. **Separate art**: distinct desktop and
  mobile source images are required (only the hero pair).
- Aspect ratios are the *rendered container* ratios. All UI copy is HTML —
  **do not bake text into the art.**

## Batch 01 — homepage + highest-priority public pages (10 assets)

| # | ID | Route | Section | Desktop render | Mobile render | Source width | Crop | Focal point |
|---|----|-------|---------|----------------|---------------|--------------|------|-------------|
| 1 | IMG-HOME-001 | `/` | Hero (desktop) | 524 px · 16/9 | hidden | **1280** | Separate art (w/ 002) | Character center-right; left third croppable |
| 2 | IMG-HOME-002 | `/` | Hero (mobile) | hidden | 320 px · 4/5 | **720** | Separate art (w/ 001) | Character centered, head top 40% |
| 3 | IMG-HOME-005 | `/` | Builder story | 524 px · 16/9 | 358 px · 3/2 | **1200** | Responsive | Builder at desk, center |
| 4 | IMG-HOME-008 | `/`, `/media` | Creative montage | 1088 px · 16/9 (full on /media; ~524 on home) | 358 px · 3/2 | **2176** | Responsive | Montage grid, center, **no text** |
| 5 | IMG-HOME-009 | `/` | Transparency | 524 px · 16/9 | 358 px · 3/2 | **1200** | Responsive | Shield center, symmetrical |
| 6 | IMG-HOME-004 | `/buy` | Buy-routes hero | 1088 px · 16/9 | 358 px · 3/2 | **2176** | Responsive | Two gateways L/R; safe center divider |
| 7 | IMG-TOKEN-007 | `/token` | Anti-impersonation | 524 px · 16/9 | 358 px · 3/2 | **1200** | Responsive | Warning glyph center, symmetrical |
| 8 | IMG-ECO-010 | `/ecosystem` | Ecosystem map | 1088 px · 16/9 | 358 px · 3/2 | **2176** | Responsive | Central hub, radiating nodes |
| 9 | IMG-WP-001 | `/whitepaper` | Cover | 792 px · 21/9 | 358 px · 16/9 | **1600** | Responsive | Title-safe center, low detail |
| 10 | IMG-STORY-001 | `/story` | Timeline — Louisiana roots | 320 px · 3/2 | 334 px · 4/3 | **720** | Responsive | Workbench center; warm→green light |

## Batch 02 — remaining story timeline (3 assets)

| # | ID | Route | Section | Desktop render | Mobile render | Source width | Crop | Focal point |
|---|----|-------|---------|----------------|---------------|--------------|------|-------------|
| 11 | IMG-STORY-004 | `/story` | XRPMan launch | 320 px · 3/2 | 334 px · 4/3 | **720** | Responsive | Character emerging, center |
| 12 | IMG-STORY-009 | `/story` | Token → ecosystem | 320 px · 3/2 | 334 px · 4/3 | **720** | Responsive | Token core center, tools around |
| 13 | IMG-STORY-010 | `/story` | Present-day identity | 320 px · 3/2 | 334 px · 4/3 | **720** | Responsive | Two-figure composition, balanced |

## Palette / style (all assets)

- Black / near-black base, `#00FF00` primary accent, restrained graphite,
  white reserved for UI (not art). Cinematic, HUD-flavored, not cluttered.
- Text-free. Preserve XRPMan character continuity from approved references.

## Notes for the generator

- Only **two** slots need separate desktop/mobile art (the hero pair,
  IMG-HOME-001 / IMG-HOME-002). Every other slot is one source cropped
  responsively — provide a composition that survives a 3/2 ↔ 16/9 (and, for the
  whitepaper cover, 16/9 ↔ 21/9) crop at the stated focal point.
- Generate at the **Source width** column; the rendered widths are only there
  to show how small/large each asset actually appears in the built site.
- The four story thumbnails share one visual language and render small
  (~320 px). Keep subjects centered and readable at thumbnail scale.
