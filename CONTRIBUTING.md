# Contributing

This is a private concept demo, so "contributing" mostly means iterating on it
quickly without breaking the things that make it work. Three rules carry most
of the weight:

## 1. The safeguarding guardrail is non-negotiable

Every scenario in the app is fictional and framed as "imagine if…". Never add
copy — child-facing or parent-facing — that asks about or references a child's
real family finances, real balance, real allowance, or how their family banks.
The fictional child used in parent-facing copy is "Jamie". The test suite
scans all content for forbidden phrasings (`src/data/mission.test.ts`); keep
that test honest rather than working around it.

## 2. Copy lives in `src/data/mission.ts`

Screens render content from the per-screen exports in
[src/data/mission.ts](src/data/mission.ts). If you're changing what the app
says, change it there — not inline in a component. This keeps the copy
reviewable in one place and is what a future CMS/localisation layer would
replace.

## 3. Money is integer pence

All amounts are integer pence, formatted with `formatMoney`/`formatSigned`
from [src/lib/format.ts](src/lib/format.ts). Never introduce floating-point
pounds. The Transaction Tracker must end at exactly £123.00 — a test enforces
it.

## Conventions

- Design tokens and reusable classes are documented in [DESIGN.md](DESIGN.md)
  and defined in `src/app/globals.css`. Component-specific styles go in a
  co-located CSS module.
- Screen components receive an `onComplete` callback and report results
  upward; `src/app/page.tsx` owns the stage machine and all cross-screen
  state.
- No new runtime dependencies without good reason — the demo's reliability
  comes from having almost nothing to break.
- UK English, £ everywhere, friendly and encouraging tone. Wrong answers are
  treated gently.

## Before you push

```bash
npm run format      # prettier
npm run lint        # eslint
npm run typecheck   # tsc --noEmit
npm test            # vitest
npm run build       # production build
```

CI runs the same five checks on every push to `main` and on every pull
request.
