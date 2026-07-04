# RedCandleKiller / XRPMan Official Website

Official planning and build repository for the RedCandleKiller / XRPMan website.

## Working model

- GPT: planner, continuity keeper, content mapper, auditor
- Claude Opus or Fable: implementation builder
- Owner: final approval
- Small branches and pull requests
- Vercel-ready deployment target
- Black + #00FF00 primary visual system

## Locked identity

- Brand: XRPMan
- Creator / alias: RedCandleKiller
- Primary buy terminals: https://dexrpl.xyz and https://xrpldex.xyz
- Token issuer: rpCB8upQziQR6P5YbHnZZAqqTMePQ8pCTR
- Currency hex: 245852504D414E00000000000000000000000000

## Planning docs

- `docs/MASTER_SITE_PLAN.md`
- `docs/IMAGE_MANIFEST.md`
- `docs/ERROR_OBSERVABILITY_SPEC.md`
- `docs/WHITEPAPER_PLAN.md`

## Development

Next.js App Router + TypeScript strict + Tailwind CSS. Vercel-ready.

```bash
npm install
npm run dev     # local development (enables the diagnostics test triggers)
npm run lint    # ESLint, zero warnings allowed
npm test        # vitest — sanitizer, dedup, token constants, status taxonomy
npm run build   # production build (all routes static)
```

Key structure:

- `src/content/` — typed content modules; all copy and facts live here, not in components
- `src/content/token.ts` — the single source of truth for the locked issuer / currency hex
- `src/lib/status.ts` — locked project status taxonomy
- `src/lib/errors/` — error observability core (sanitize → normalize → persist → toast)
- `src/content/imageManifest.ts` — image slot manifest; components reference stable `IMG-*` IDs

Do not invent token metrics, roadmap completions, partnerships, exchange listings, or financial claims. Anything dynamic must be verified before publication.
