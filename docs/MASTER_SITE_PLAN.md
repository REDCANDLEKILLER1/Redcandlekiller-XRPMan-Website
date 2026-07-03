# XRPMan Official Website — Master Site Plan

Status: planning source of truth
Owner: RedCandleKiller
Planner/auditor: GPT
Builder: Claude Opus or Fable

## Mission

Build the official public home for RedCandleKiller / XRPMan. The site must explain the token, the builder history, the ecosystem, the creative universe, verified buy routes, transparency, current products, and future direction without overstating unfinished work.

The site should borrow the structural discipline and polish of the existing TruFi MVP while remaining visually and narratively distinct.

## Core visual system

- Background: black / near-black
- Primary accent: #00FF00
- Secondary accents: restrained white, graphite, occasional blue only for specific partner/ecosystem visuals
- Visual language: ledger HUD, cinematic city, green energy, precise card systems, minimal clutter
- Character continuity: XRPMan hero design must remain consistent with approved references
- Exact brand spelling: XRPMan
- XMΣMΣ uses sigmas when referenced

## Proposed route map

### `/`
Cinematic homepage.
- Hero: XRPMan / RedCandleKiller
- Primary CTA: Buy $XRPMAN
- Secondary CTA: Explore Ecosystem
- Verified token identity strip
- Story snapshot
- Ecosystem highlights
- Current live products
- Community and media
- Future direction teaser

### `/token`
Verified token information.
- Name / ticker
- Issuer
- Currency hex
- launch date
- supply information only when verified
- AMM / market links
- holder and liquidity figures only when live-fetched or date-stamped
- risk disclosure
- anti-impersonation verification block

### `/buy`
Purchase and trading routes.
Priority routes:
1. https://dexrpl.xyz
2. https://xrpldex.xyz
Then other verified external XRPL market interfaces.
Each route must be clearly labeled as first-party or third-party.

### `/story`
RedCandleKiller / XRPMan history.
- carpenter by trade, artist and builder by passion
- Louisiana roots
- XRPMan launch story
- evolution from token into apps, comics, music, wallets, bots, and tools
- builder philosophy
- mission and values

### `/ecosystem`
One map of the broader XRPMan build universe.
Potential live/current items must be classified as:
- Live
- Beta / testnet
- Active build
- Experiment
- Future option

Candidate ecosystem entries:
- ShadowWatch
- XRPMan wallet / multiwallet work
- Token Terminal / DEX tooling
- NFT Player
- RedCandleKiller Comics
- music / media
- Striker
- ATIX relationship where appropriate
- CODED / game work where appropriate

No project may be shown as live unless verified.

### `/apps`
Dedicated product directory with cards, live links, status badges, screenshots, and exact deployment state.

### `/media`
- music
- NFTs
- comics
- videos
- promo art
- interviews / shows

### `/whitepaper`
Public whitepaper experience with:
- readable web version
- downloadable PDF later
- version number
- publish date
- changelog
- clear separation between history, current state, and future direction

### `/transparency`
- token identity
- issuer verification
- known official links
- first-party vs third-party services
- risk disclosures
- wallet / supply disclosures only when verified
- scam warning and impersonation guidance

### `/community`
- X
- Telegram
- recurring shows and community touchpoints
- partners / collaborators only with approved wording

### `/contact`
- business contact
- media contact
- technical collaboration
- general community links

### `/settings`
User-facing settings and diagnostics hub.
Required:
- theme controls if added later
- reduced motion
- sound preferences if media is added
- diagnostics panel
- full local error log viewer
- copy error report
- clear local logs
- privacy note explaining what is local vs transmitted

### `/legal`
- disclaimer
- privacy
- terms
- third-party link disclaimer
- no guarantee / no financial advice language

## Homepage section order

1. Cinematic hero
2. Verified token identity
3. Buy routes
4. Builder story
5. Ecosystem map
6. Live apps
7. Media / creative universe
8. Transparency
9. Whitepaper CTA
10. Community
11. Footer with official links and token verification

## Technical direction

Recommended baseline:
- Next.js App Router
- TypeScript strict mode
- Tailwind CSS
- Vercel-ready
- centralized content files
- reusable card/section system
- static-first rendering where possible
- dynamic data isolated behind typed adapters
- no secrets client-side
- no wallet or signing logic in initial phases

## Content architecture

Use typed content modules so factual corrections do not require editing page components.
Suggested:
- `src/content/site.ts`
- `src/content/token.ts`
- `src/content/buyRoutes.ts`
- `src/content/history.ts`
- `src/content/ecosystem.ts`
- `src/content/media.ts`
- `src/content/community.ts`
- `src/content/roadmap.ts`
- `src/content/whitepaper.ts`

## Status taxonomy

Every project or feature must use one of:
- LIVE
- BETA
- TESTNET
- ACTIVE BUILD
- EXPERIMENT
- FUTURE OPTION
- ARCHIVED

Never collapse these states into generic "available" language.

## Builder workflow

- Phase-specific branches
- small PRs
- no direct large rewrites
- screenshot evidence for visual PRs
- CI required before merge once configured
- planner audit before merge
- exact commit hashes recorded at checkpoints

## Initial phases

### Phase 0 — Scaffold and shell
- Next.js/TS/Tailwind
- navigation
- footer
- layout system
- token identity constants
- content architecture
- settings route shell
- error logging foundation
- placeholder image slots with explicit manifest IDs

### Phase 1 — Core public pages
- Home
- Token
- Buy
- Story
- Ecosystem

### Phase 2 — Transparency + Whitepaper
- Transparency page
- Whitepaper web renderer
- version/changelog system

### Phase 3 — Media + apps directory
- image/video cards
- app statuses
- live links

### Phase 4 — Polish
- motion
- image optimization
- accessibility
- metadata / SEO
- performance pass

## Non-negotiables

- Do not invent market stats.
- Do not publish unverified wallet allocations.
- Do not imply guaranteed returns.
- Do not claim audits that did not occur.
- Do not list a product as live unless verified.
- Keep first-party and third-party buy routes visibly distinct.
- Keep exact issuer and currency hex in one centralized source.
