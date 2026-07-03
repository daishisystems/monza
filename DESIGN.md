# Monzo Money Mission — build conventions (read me first)

Mobile-first Next.js 15 (App Router) + React 19 + TypeScript prototype. No new
dependencies. No network calls. Local state only. Everything renders inside a
430px-wide `.app-frame` phone frame (see `src/app/layout.tsx`).

## SAFEGUARDING GUARDRAIL (non-negotiable)

All scenarios are fictional, framed as "imagine if…". Never ask about — or
add copy referencing — the child's real family money, real balance, real
allowance, or how their family banks. The fictional child in parent-facing
copy is "Jamie".

## Where things live

- `src/data/mission.ts` — ALL copy and content, exported per screen
  (`mission`, `safetyChallenge`, `cashDigital`, `transactionTracker`,
  `bankReady`, `parentRecap`, `insights`). Read it before building; render
  from these exports, do not re-hardcode copy.
- `src/lib/format.ts` — `formatMoney(pence)` → "£123.00",
  `formatSigned(pence)` → "+£25.50" / "−£9.20". Money is ALWAYS integer pence.
- `src/lib/types.ts` — `MissionResults`, `SafetyRating`, `emptyResults`.
- `src/app/page.tsx` — the stage machine. It renders each screen inside
  `<main className="screen">` and owns the header + progress bar. Screens
  receive an `onComplete` callback (see the exact prop contracts there).
- Shared components: `ProgressBar`, `CoachMessage` (tone: info/success/hint),
  `StarRating`, `Badge` — use them, don't reinvent them.

## Component rules

- Screen components live in `src/components/<Name>.tsx`, default export,
  `"use client"` at the top, props exactly as `page.tsx` passes them.
- Do NOT render `<main>`, the header, or the progress bar — page.tsx does.
  Return screen content as a fragment/divs that sit in a flex column with
  16px gaps.
- Component-specific styles: create `<Name>.module.css` next to the
  component. NEVER edit `globals.css` (parallel agents would conflict).
- Emojis are fine as icons. Inline SVG for anything fancier. No image files,
  no external URLs, no next/image.

## Design system (globals.css) — use these classes

Cards: `.card`, `.card-coral` (coral gradient, white text — bank-app feel),
`.card-dark` (navy). Type: `.eyebrow`, `.title-xl`, `.title-lg`, `.title-md`,
`.body-text`, `.muted`, `.small`, `.center`, `.money` (tabular numbers).
Buttons: `.btn` + `.btn-primary` / `.btn-secondary` / `.btn-ghost` /
`.btn-choice` (+`.selected`), `.btn-row` (2-col grid).
Quiz: `.option-row` (+`.selected` `.correct` `.wrong`), `.tickbox`,
`.text-input`. Feed rows: `.list-row`, `.row-emoji`, `.row-main`,
`.row-title`, `.row-sub`, `.amount-in`, `.amount-out`.
Balance: `.balance-label`, `.balance-value`. Stats: `.stat-grid`,
`.stat-card`, `.stat-value`, `.stat-label`. Badges: `.badge-grid` +
`<Badge>`. Misc: `.chip`, `.chip-navy`, `.pill`, `.stack-8/12/16`,
`.spacer`, `.divider`, `.feedback-correct`, `.feedback-wrong`.
Animation helpers: `.anim-pop`, `.anim-bounce`, `.anim-shake`;
confetti: `.confetti-layer` > `.confetti-piece` (position/color/delay via
inline style). Key a re-mounting element to replay its entrance animation.

Tokens: coral `var(--coral)`, ink `var(--ink)`, `--green`, `--gold`,
`--bad`, `--blue` (+ `-soft` tints), radii `--radius-lg/md/sm`.

## Tone

Friendly, encouraging, child-safe, never patronising; short sentences;
UK English; "£" everywhere. Celebrate progress. This must feel like a
polished app, not a worksheet.
