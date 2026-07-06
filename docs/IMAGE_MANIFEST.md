# XRPMan Website — Image Production Manifest

Status: **All 13 locked slots LIVE** — Batch 01 (10/10) + Batch 02 (3/3) wired.
Production method: batches of 10 images.
Delivery method: commit approved optimized assets to this repository so Claude can retrieve exact files by path.

> **Phase 1 update (2026-07-04):** The batch concepts below were a planning
> *hypothesis*. They have now been validated/revised against the real,
> responsive site layouts. The authoritative, layout-derived spec is
> **`docs/IMAGE_BATCH_01_LOCK.md`** (mirrored by `lockedSlots` in
> `src/content/imageManifest.ts`). See **“Phase 1 reconciliation”** at the
> bottom of this file for exactly what was removed, merged, resized, or split.

> **Batch 01 asset integration (2026-07-06):** The 10 approved Batch 01
> WebP assets are committed and wired. See **“Batch 01 delivered”** below.

> **Batch 02 asset integration (2026-07-06):** The 3 remaining story-timeline
> slots are now LIVE (sources B2-06 → STORY-004, B2-02 → STORY-009, B2-03 →
> STORY-010). All 13 locked slots are wired. Details in
> `docs/IMAGE_BATCH_01_LOCK.md` → “Batch 02 integration record”. Three pack
> assets (B2-01 text/NEEDS_REVIEW, B2-04, B2-05) were not wired — see there.

## Batch 01 delivered (LIVE)

Approved WebP served from **`public/assets/images/`** (referenced by
`lockedSlots[].src`). Lossless PNG masters at the locked source dimensions are
archived at **`assets/originals/batch-01/`** (kept, not served, so they don't
bloat the deployment). Optimized WebP payload for all 10 wired images: ~2.5 MB.

| ID | File (`/assets/images/…`) | Route | State |
|----|---------------------------|-------|-------|
| IMG-HOME-001 | `IMG-HOME-001__homepage-desktop-hero__1280x720.webp` | `/` | LIVE |
| IMG-HOME-002 | `IMG-HOME-002__homepage-mobile-hero__720x900.webp` | `/` | LIVE |
| IMG-HOME-005 | `IMG-HOME-005__builder-story-wide__1200x675.webp` | `/` | LIVE |
| IMG-HOME-008 | `IMG-HOME-008__creative-universe-wide__2176x1224.webp` | `/`, `/media` | LIVE |
| IMG-HOME-009 | `IMG-HOME-009__transparency-shield-wide__1200x675.webp` | `/` | LIVE |
| IMG-HOME-004 | `IMG-HOME-004__buy-routes-twin-gateways__2176x1224.webp` | `/buy` | LIVE |
| IMG-TOKEN-007 | `IMG-TOKEN-007__anti-impersonation-shield__1200x675.webp` | `/token` | LIVE |
| IMG-ECO-010 | `IMG-ECO-010__ecosystem-map-wide__2176x1224.webp` | `/ecosystem` | LIVE |
| IMG-WP-001 | `IMG-WP-001__whitepaper-vision-cover__1600x686.webp` | `/whitepaper` | LIVE |
| IMG-STORY-001 | `IMG-STORY-001__louisiana-roots-workshop__720x480.webp` | `/story` | LIVE |

Delivery rules honored: original filenames + IDs preserved; WebP optimized (PNG
masters kept); only the homepage hero pair (IMG-HOME-001/002) is eager —
everything else is `loading="lazy"`; focal points applied via CSS
`object-position` where off-center (IMG-HOME-001 `72% 50%`, IMG-HOME-002
`78% 45%`, IMG-HOME-005 / IMG-HOME-009 `47% 50%`; all others centered); no
layout changes; container aspect ratios unchanged so no CLS. **0 unused
assets** — all 10 map to a locked slot.

**Batch 02 — now delivered (2026-07-06):** `IMG-STORY-004` (XRPMan launch ←
B2-06), `IMG-STORY-009` (token → ecosystem ← B2-02), `IMG-STORY-010`
(present-day identity ← B2-03) are wired and LIVE. No slots remain on the
placeholder.

## Rules

- Do not generate final assets until page layout and aspect ratios are confirmed.
- Preserve XRPMan identity and suit continuity from approved references.
- Primary palette: black + #00FF00.
- Avoid random text inside artwork unless explicitly required.
- Prefer text-free cinematic assets; site UI should render copy as HTML for accuracy and accessibility.
- Each generated image gets an immutable manifest ID.
- Keep source PNG and optimized WebP/AVIF derivatives where practical.
- Never overwrite an approved asset silently; version it.

## Proposed repository structure

`public/assets/xrpman/hero/`
`public/assets/xrpman/token/`
`public/assets/xrpman/story/`
`public/assets/xrpman/ecosystem/`
`public/assets/xrpman/apps/`
`public/assets/xrpman/media/`
`public/assets/xrpman/transparency/`
`public/assets/xrpman/whitepaper/`
`public/assets/xrpman/community/`
`public/assets/xrpman/backgrounds/`

## Batch 01 — Homepage foundation

1. `IMG-HOME-001` — Main desktop hero, XRPMan in liquidity city, wide 16:9
2. `IMG-HOME-002` — Mobile hero, centered character, 4:5
3. `IMG-HOME-003` — Token verification visual, glowing X ledger seal, 1:1
4. `IMG-HOME-004` — Two gateways concept for dexrpl.xyz / xrpldex.xyz, 16:9
5. `IMG-HOME-005` — Builder at workstation, Louisiana night, #00FF00 monitors, 16:9
6. `IMG-HOME-006` — Ecosystem constellation/map, 16:9
7. `IMG-HOME-007` — Apps grid background, abstract HUD, 16:9
8. `IMG-HOME-008` — Creative universe montage without embedded text, 16:9
9. `IMG-HOME-009` — Transparency shield / ledger verification scene, 16:9
10. `IMG-HOME-010` — Whitepaper CTA, future ledger horizon, 16:9

## Batch 02 — Story and history

11. `IMG-STORY-001` — Louisiana roots, workshop/carpentry to night builder transition
12. `IMG-STORY-002` — Carpenter hands / tools / green code reflected in safety glasses
13. `IMG-STORY-003` — Comic artist desk with XRPMan sketches
14. `IMG-STORY-004` — XRPMan launch-era symbolic scene
15. `IMG-STORY-005` — Builder alone at night, apps and music in progress
16. `IMG-STORY-006` — Community formation around ledger city
17. `IMG-STORY-007` — Comics evolution
18. `IMG-STORY-008` — Music evolution
19. `IMG-STORY-009` — Wallet/tool builder evolution
20. `IMG-STORY-010` — Present-day RedCandleKiller / XRPMan dual identity

## Batch 03 — Token and buying

21. `IMG-TOKEN-001` — Verified issuer seal
22. `IMG-TOKEN-002` — XRPL token path visual
23. `IMG-TOKEN-003` — First-party terminal gateway A
24. `IMG-TOKEN-004` — First-party terminal gateway B
25. `IMG-TOKEN-005` — Third-party routes constellation
26. `IMG-TOKEN-006` — AMM/liquidity concept
27. `IMG-TOKEN-007` — Anti-impersonation warning visual
28. `IMG-TOKEN-008` — Trustline education visual
29. `IMG-TOKEN-009` — Buy flow illustration
30. `IMG-TOKEN-010` — Market-risk disclosure visual

## Batch 04 — Ecosystem

31. `IMG-ECO-001` — ShadowWatch
32. `IMG-ECO-002` — Multiwallet suite
33. `IMG-ECO-003` — Token terminal / DEX tooling
34. `IMG-ECO-004` — NFT Player
35. `IMG-ECO-005` — Comics platform
36. `IMG-ECO-006` — Music/media
37. `IMG-ECO-007` — Striker
38. `IMG-ECO-008` — ATIX relationship visual where approved
39. `IMG-ECO-009` — CODED game universe
40. `IMG-ECO-010` — Unified ecosystem map

## Batch 05 — Whitepaper and future

41. `IMG-WP-001` — Vision cover
42. `IMG-WP-002` — Builder economy
43. `IMG-WP-003` — Utility layers
44. `IMG-WP-004` — Community layer
45. `IMG-WP-005` — Media/IP layer
46. `IMG-WP-006` — Intelligence/tools layer
47. `IMG-WP-007` — Wallet/access layer
48. `IMG-WP-008` — Future interoperability concept
49. `IMG-WP-009` — Roadmap horizon
50. `IMG-WP-010` — Closing mission image

## Batch 06 — Community and media

51-60 reserved after page inventory is locked.

## Asset metadata required for every file

- manifest ID
- filename
- page route
- section
- aspect ratio
- source generation date
- source prompt version
- approval state
- optimization state
- alt text
- notes on character continuity

## Approval states

- PLANNED
- GENERATED
- REVIEW
- APPROVED
- OPTIMIZED
- LIVE
- RETIRED

## Delivery workflow

1. Builder locks actual slot dimensions.
2. Planner updates this manifest.
3. Generate exactly 10 assets per batch.
4. Visual QA for identity, anatomy, accidental text, logos, continuity.
5. Rename to manifest IDs.
6. Optimize.
7. Commit to a dedicated asset branch.
8. Open PR with contact sheet / screenshot evidence.
9. Merge approved assets.
10. Claude retrieves by exact repository path.

## Phase 1 reconciliation (hypothesis → real layout)

The old batch lists proposed ~50 concepts. Against the actual Phase 1 site,
the locked set is **13 slots** (Batch 01 = 10, Batch 02 = 3). The homepage and
high-priority pages drove the first batch; the rest of the old concepts were
not needed to build a coherent, non-noisy site.

**Removed (no image — replaced by HUD/CSS + HTML text, or would duplicate a scene):**

- `IMG-HOME-003` (token seal) and `IMG-TOKEN-001` (issuer seal) — token
  identity is communicated with HTML + copy buttons; two near-identical “seal”
  scenes added no value.
- `IMG-HOME-006` (homepage ecosystem map) — would duplicate `IMG-ECO-010` on
  `/ecosystem`. Homepage ecosystem section uses status-badged cards instead.
- `IMG-HOME-007` (apps HUD background) — apps directory reads better as
  text + status cards; background art would be decorative filler.
- `IMG-HOME-010` (whitepaper CTA horizon) — would duplicate `IMG-WP-001`; the
  homepage whitepaper CTA is intentionally text-only.
- `IMG-TOKEN-002…010`, `IMG-ECO-001…009`, `IMG-STORY-002/003/005…008`,
  `IMG-WP-002…010` — dropped from active use. The **per-card** ecosystem/app
  thumbnails (`IMG-ECO-001…009`) were explicitly avoided: cards use HUD/CSS +
  status badges, not one image each.

**Repurposed / resized:**

- `IMG-HOME-004` — kept, but its home *section* became the dedicated `/buy`
  page hero (route updated to `/buy`).
- `IMG-HOME-008` — now serves double duty: homepage media section **and** the
  `/media` page hero (single asset, no duplicate scene).
- Story thumbnails (`IMG-STORY-001/004/009/010`) — resized to small ~320 px
  desktop timeline thumbnails (were envisioned as large 16:9 scenes).

**Split:**

- The hero is the only **separate desktop/mobile art** pair
  (`IMG-HOME-001` 16/9 desktop + `IMG-HOME-002` 4/5 mobile). Every other slot
  is one source cropped responsively.

Net: fewer, stronger cinematic assets; no per-card imagery; no duplicate
scenes; all page copy in HTML. Batches 02–06 in the sections above remain
**planning hypotheses** to be validated in later phases the same way.
