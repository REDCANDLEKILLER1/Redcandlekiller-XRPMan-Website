# XRPMan Website — Image Production Manifest

Status: planning only. Generate after layout slots are locked.
Production method: batches of 10 images.
Delivery method: commit approved optimized assets to this repository so Claude can retrieve exact files by path.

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
