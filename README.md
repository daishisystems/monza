# Monzo Money Mission

**A NestiFi concept demo — Monzo's primary financial-literacy resources,
reimagined as an interactive, app-native family learning journey.**

> Monzo already has strong financial-literacy content. NestiFi turns it into
> an interactive, AI-supported family learning journey: child activity,
> parent follow-up, and bank-level insight.

This is a mobile-first web prototype of one complete mission — _"What is a
bank and why does it matter?"_ — built from the Monzo × First News primary
school materials (lesson plan, PowerPoint, both worksheets, the Transaction
Tracker game, and the parent guide). It is designed to be shown on a phone in
5–8 minutes and to feel like something that could sit inside the Monzo app.

- [What it demonstrates](#what-it-demonstrates)
- [The journey](#the-journey)
- [Quick start](#quick-start)
- [Showing the demo](#showing-the-demo)
- [Architecture](#architecture)
- [Project structure](#project-structure)
- [Design system](#design-system)
- [Safeguarding guardrails](#safeguarding-guardrails)
- [Quality and CI](#quality-and-ci)
- [Deployment](#deployment)
- [From demo to product](#from-demo-to-product)
- [Deliberately out of scope](#deliberately-out-of-scope)
- [Source materials and credits](#source-materials-and-credits)
- [License](#license)

## What it demonstrates

The prototype layers three things on top of Monzo's existing content:

1. **A child journey** — the lesson's activities as polished, tappable
   interactions rather than printable worksheets.
2. **An AI coach layer** — "Coach Penny" reacts to every answer with
   encouragement, hints, and misconception correction. In this prototype the
   coaching is deliberately rule-based (hardcoded, reliable, demo-safe); the
   interaction points are exactly where a production LLM coach would plug in.
3. **A parent and bank value layer** — a parent recap with real results from
   the child's run plus conversation starters from the parent guide, and an
   illustrative Monzo insight dashboard showing what anonymised engagement
   data could teach the bank — completion, concept understanding, common
   misconceptions, and readiness for the next mission.

## The journey

Five child-facing steps, then the two value screens:

| #   | Screen                      | Source material                  | What happens                                                                                                                                                                                                                                                             |
| --- | --------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | **Welcome**                 | Lesson framing                   | Mission intro, "takes about 5 minutes", start CTA                                                                                                                                                                                                                        |
| 2   | **The £500 Challenge**      | PowerPoint starter activity      | "Imagine you are responsible for looking after £500…" — rate four storage ideas for Safety and Organisation (1–5 stars), compare verdicts, land on the big idea: _banks were created to help people trust that their money is safe and recorded properly_                |
| 3   | **Cash vs Digital**         | Worksheet 1                      | All nine statements as a tap-to-sort game with instant feedback, per-statement hints, and misconception tracking                                                                                                                                                         |
| 4   | **Transaction Tracker**     | The board game (the centrepiece) | Account opens with £80.00; ten transactions ("Cake sale success +£25.50", "Cinema time −£9.20"…) — the child calls _money in_ or _money out_, watches the animated balance update, and a Monzo-style feed grows below; ends on Bank Statement Day at exactly **£123.00** |
| 5   | **Bank Ready Check**        | Worksheet 2                      | Four quick questions (multi-select, single choice, fill-the-blank, and an open savings goal), then confetti, four badges, and the junior-account message                                                                                                                 |
| 6   | **Parent Recap**            | Parent guide                     | What Jamie learned, the actual scores from this run, a gentle "worth a chat" nudge if a misconception surfaced, and four home conversation starters                                                                                                                      |
| 7   | **Monzo Insight Dashboard** | Commercial concept               | Illustrative anonymised metrics, most common misconception, recommended next mission, and the pipeline of next modules                                                                                                                                                   |

All learning content — prompts, coach lines, hints, transactions, quiz
answer keys, parent copy — lives in one reviewable file:
[`src/data/mission.ts`](src/data/mission.ts). (Small UI chrome strings like
button labels live in their components.)

## Quick start

Prerequisites: **Node 20+** (`.nvmrc` says 22) and npm. No environment
variables, no accounts, no API keys — the prototype is fully self-contained.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. To view on a phone, use the _Network_ URL that
`next dev` prints (phone and computer on the same Wi-Fi).

All scripts:

| Command                           | What it does                                          |
| --------------------------------- | ----------------------------------------------------- |
| `npm run dev`                     | Dev server with fast refresh                          |
| `npm run build`                   | Production build                                      |
| `npm start`                       | Serve the production build                            |
| `npm test`                        | Run the Vitest suite (content integrity + formatting) |
| `npm run test:watch`              | Tests in watch mode                                   |
| `npm run lint`                    | ESLint (`next/core-web-vitals` + TypeScript rules)    |
| `npm run typecheck`               | `tsc --noEmit`                                        |
| `npm run format` / `format:check` | Prettier write / verify                               |

## Showing the demo

A full presenter walkthrough with talking points, timings, and Q&A crib notes
is in [`docs/DEMO_SCRIPT.md`](docs/DEMO_SCRIPT.md). The short version:

- Show it on a phone; the app is designed for a ~375–430px viewport (on
  desktop it renders in a phone frame, which also demos well on a projector).
- Get one Cash-vs-Digital answer wrong _on purpose_ — the coach's gentle
  correction is the NestiFi story in one moment.
- The Insight Dashboard has a **Restart demo** button that resets all state,
  so you can hand the phone around.

## Architecture

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript (strict) · plain
CSS design system. No backend, no database, no authentication, no external
API calls, and no runtime dependencies beyond React/Next itself.

That smallness is a feature: the demo has almost nothing that can fail on
stage, and every architectural seam is one a production build would replace
deliberately.

Key decisions:

- **A single stage machine.** [`src/app/page.tsx`](src/app/page.tsx) owns one
  `Stage` union (`welcome → safety → cashDigital → tracker → bankReady →
parent → insights`) and a `MissionResults` accumulator. Each screen is a
  self-contained client component that reports upward through an
  `onComplete` callback. Restarting resets state in one place.
- **Content as data.** The learning content — prompts, coach lines, hints,
  transactions, quiz options, parent copy, dashboard metrics — is exported
  per-screen from [`src/data/mission.ts`](src/data/mission.ts); components
  render it rather than owning it (only incidental UI chrome, such as button
  labels, is defined inline). This is the seam where a CMS, localisation, or
  additional missions would plug in.
- **Money is integer pence.** All amounts are integers
  (`£80.00` → `8000`), formatted through
  [`src/lib/format.ts`](src/lib/format.ts). No floating-point money, ever.
  The Transaction Tracker's balance animation counts in pence via
  `requestAnimationFrame` and is guarded against unmounts.
- **Rule-based "AI", real interaction design.** Coach Penny's messages are
  hardcoded per interaction (success/hint tones, per-statement hints,
  score-tiered summaries, misconception tracking). The point of the demo is
  the _shape_ of the coaching layer; swapping the copy source for an LLM call
  doesn't change any component contract.
- **Reliable interactions over flashy ones.** Tap-to-sort instead of
  drag-and-drop, CSS keyframe animations instead of an animation library,
  hydration-safe confetti (randomness generated after mount).

## Project structure

```
├── .github/workflows/ci.yml    # lint, typecheck, test, build (main + PRs)
├── DESIGN.md                   # design-system + component conventions
├── docs/DEMO_SCRIPT.md         # presenter walkthrough
├── src/
│   ├── app/
│   │   ├── globals.css         # design tokens + full component CSS library
│   │   ├── layout.tsx          # phone frame, Nunito font, metadata
│   │   └── page.tsx            # the stage machine (all cross-screen state)
│   ├── components/
│   │   ├── WelcomeScreen.tsx       # 1 — intro + hand-drawn SVG hero
│   │   ├── SafetyChallenge.tsx     # 2 — £500 challenge star ratings
│   │   ├── CashDigitalQuiz.tsx     # 3 — tap-to-sort worksheet
│   │   ├── TransactionTracker.tsx  # 4 — the centrepiece balance game
│   │   ├── BankReadyCheck.tsx      # 5 — quiz + badges + confetti
│   │   ├── ParentRecap.tsx         # 6 — parent layer
│   │   ├── InsightDashboard.tsx    # 7 — Monzo value layer
│   │   ├── CoachMessage.tsx        # Coach Penny bubble (info/success/hint)
│   │   ├── ProgressBar.tsx         # "Step X of 5"
│   │   ├── StarRating.tsx          # accessible 1–5 stars
│   │   └── Badge.tsx               # completion badges
│   ├── data/
│   │   ├── mission.ts          # ALL copy and content, per screen
│   │   └── mission.test.ts     # content-integrity + guardrail tests
│   └── lib/
│       ├── format.ts           # integer-pence money formatting
│       ├── format.test.ts
│       └── types.ts            # MissionResults contract
```

Component-specific styles live in co-located `*.module.css` files next to
each screen.

## Design system

Monzo-_inspired_, deliberately not a clone (see
[License](#license) for the brand position):

- **Hot coral** `#FF4F40` accent on **soft off-white** `#FAF5F1`, ink navy
  text, gold/green/blue support colours — all defined as CSS custom
  properties in [`src/app/globals.css`](src/app/globals.css).
- Rounded cards (24px), pill chips, 56px touch targets, Nunito (self-hosted
  via `next/font` at build time — no runtime font requests).
- A small reusable class library (`.card`, `.card-coral`, `.btn-primary`,
  `.option-row`, `.list-row`, `.stat-card`, animation helpers…) documented
  for contributors in [`DESIGN.md`](DESIGN.md).
- Respects `prefers-reduced-motion`; interactive elements have visible focus
  states and ARIA labels (progress bar, star ratings, quiz options).

## Safeguarding guardrails

The source lesson plan carries a money-sensitivity note, and the prototype
treats it as a hard constraint:

- Every scenario is fictional and framed as **"imagine if…"** — the £500 is
  imaginary, the £80 account is imaginary, and the app says so.
- The app **never asks** about a child's real family finances, real balance,
  real allowance, or how their family banks. Parent-facing copy uses a
  fictional child, "Jamie".
- Wrong answers are treated as coaching moments, never failures; the parent
  recap frames misconceptions as "worth a chat".
- The insight dashboard is explicitly labelled illustrative, and its concept
  is anonymised aggregate engagement — never household financial data.

These rules are enforced two ways: socially (documented here, in
[`CONTRIBUTING.md`](CONTRIBUTING.md) and [`DESIGN.md`](DESIGN.md)) and
mechanically — `src/data/mission.test.ts` scans every string in the content
tree for forbidden phrasings and fails the build if one appears.

## Quality and CI

- **Tests** (Vitest): money formatting, and content-integrity invariants the
  demo depends on — the tracker must sum to exactly £123.00 in integer
  pence, Worksheet 1 must keep its 4 cash / 5 digital split, quiz questions
  must have coherent answer keys, and the safeguarding scan must pass.
- **Lint**: ESLint 9 flat config with `next/core-web-vitals` +
  `next/typescript`.
- **Formatting**: Prettier, checked in CI.
- **Types**: TypeScript `strict` with `tsc --noEmit` in CI.
- **CI**: GitHub Actions ([.github/workflows/ci.yml](.github/workflows/ci.yml))
  runs format check → lint → typecheck → tests → production build on every
  push to `main` and on every pull request.

## Deployment

The app has no backend of its own — no database, no APIs, no environment
variables — so any Node-capable host can serve the Next.js build:

- **Vercel** (fastest): `npx vercel` from the repo root — no configuration
  needed. Use `npx vercel --prod` for a stable URL to share before the
  meeting.
- **Anything else**: `npm run build && npm start` behind any Node host
  (Cloud Run, Firebase App Hosting, Render…).

For a phone demo without deploying at all, `npm run dev` and the LAN URL is
enough.

## From demo to product

What the prototype's seams are designed to become:

- **More missions** — the content model in `mission.ts` generalises to the
  modules teased on the dashboard (saving for a goal, first card, safe
  spending online, fraud awareness…). Each new mission is data plus at most
  one new interaction type.
- **A real coach** — replace the rule-based copy lookups with an LLM behind
  the same `CoachMessage` interaction points, with the same tone rules and
  guardrails as system constraints.
- **White-labelling** — the design system is CSS custom properties; a
  different bank is a token swap plus content review. "Monzo Money Mission"
  is one skin of a NestiFi platform.
- **Real insight** — anonymised, aggregated engagement events feeding the
  dashboard that is currently illustrative.
- **In-app embedding** — the journey is a self-contained mobile web app by
  design, embeddable in the Monzo app via webview as a first step, with a
  native rebuild sharing the same content model as the end state.

## Deliberately out of scope

No native apps, no real Monzo integration or Open Banking, no authentication,
no child/parent accounts, no database, no CMS, no live LLM calls, no
analytics, no real customer data. The win for this prototype is not technical
depth — it's making the journey feel inevitable inside Monzo's app.

## Source materials and credits

Learning content adapted from the **Monzo × First News** primary
financial-literacy resources: the lesson plan, the "What is a bank and why
does it matter?" presentation, Worksheet 1 (Cash vs Digital), Worksheet 2
(Are You Bank Ready?), the Transaction Tracker game, and the parent guide.
Those materials remain the property of their respective owners.

## License

Private concept demo — see [LICENSE](LICENSE). Not affiliated with, endorsed
by, or sponsored by Monzo Bank Ltd; the Monzo name and visual direction are
used solely to illustrate a proposed partnership, and the UI is
Monzo-inspired rather than a reproduction. All insight data shown in the app
is illustrative.
