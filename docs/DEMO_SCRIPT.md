# Demo script — Monzo Money Mission

Target length: **5–8 minutes**. Best shown on a phone (or a phone-sized
browser window). The app restarts cleanly from the Insight Dashboard, so you
can run it as many times as needed.

## Setup (before the meeting)

1. `npm run dev`, then open the app on a phone via the network URL Next.js
   prints (phone and laptop on the same Wi-Fi), or deploy to Vercel and use
   that URL.
2. Do one full run-through so the flow is muscle memory.
3. Leave the app on the Welcome screen.

## Opening (30s) — Welcome screen visible

> "Monzo already has strong financial-literacy content — the primary lesson
> plan, the worksheets, the Transaction Tracker game you built with First
> News. What we've done is show how NestiFi could turn that exact content
> into an interactive family learning journey inside the Monzo app."

Point out: Monzo-inspired look, "Step 1 of 5", takes about 5 minutes.

## The £500 Challenge (1 min) — tap Start mission

> "The child starts with an 'imagine if' scenario — we deliberately never ask
> about their real family finances. That money-sensitivity guardrail from
> your own lesson plan is enforced throughout."

Rate all four ideas quickly — two star taps and Next each, under 30 seconds
total (note Coach Penny reacting to each idea). At the verdict screen:

> "They discover for themselves that a bank wins on both safety and
> organisation — that's the lesson's big idea, straight from your slides."

## Cash vs Digital (1 min)

> "Worksheet 1 becomes a tap-to-sort game."

Answer one correctly, then get one **wrong on purpose** — when "You can't
see or hold it" comes up (statement 5), answer **Cash**. That statement is
misconception-tagged, so the app records "Digital money is not real money"
and the Parent Recap's "Worth a chat" nudge will appear later in the demo:

> "This is the NestiFi layer — the coach catches the misconception gently and
> explains. Every wrong answer is a coaching moment, and the misconception is
> remembered."

Skip through a few more, show the score screen.

## Transaction Tracker (2 min) — the centrepiece

> "This is your Transaction Tracker board game, digitised."

Open the account, then work through 3–4 transactions:

> "Money in or money out? The child makes the call, then watches the balance
> update — the bank keeps the record automatically, which is the whole point
> of the lesson."

Let them see the animated balance and the growing transaction feed (it looks
like a Monzo feed on purpose). If time is short, speed through the remaining
transactions — each is just two taps — to reach Statement Day:

> "Bank Statement Day: £123.00, every transaction recorded."

## Bank Ready Check (1 min)

Speed through the four questions, type a savings goal, land on the
celebration:

> "Worksheet 2 becomes a badge moment — and note the closing message: junior
> accounts, opened with a trusted adult. That's Monzo's future customer."

## Parent Recap (1 min) — tap "Show my grown-up"

> "After the mission, the parent gets a recap of what Jamie actually did —
> real scores from this run — plus the conversation starters from your parent
> guide, so the learning continues at home. If a misconception came up, the
> parent is nudged to talk about it — framed as a chat, never a failure."

## Monzo Insight Dashboard (1 min) — tap "Continue learning at home"

> "And this is the commercial layer. Anonymised engagement across families:
> completion, concept understanding, the most common misconception, and what
> families are ready to learn next. NestiFi gives Monzo insight into family
> financial confidence — without ever asking a household about its actual
> finances."

Point at the next-module chips:

> "Each of these is another mission built the same way — saving goals, first
> card, fraud awareness. This is a content pipeline, not a one-off."

## Close (30s)

> "So: your content, your brand, our layer — a living, AI-supported family
> learning journey inside the Monzo app. Static PDFs become an engagement
> loop between child, parent, and Monzo."

Tap **Restart demo** if anyone wants to play with it themselves — that's
usually the best sign the pitch landed.

## Q&A crib notes

- **Is the AI real?** The coaching layer in this prototype is deliberately
  rule-based for reliability; the production NestiFi layer swaps in an LLM
  coach behind the same interaction points (hints, misconception correction,
  next-step recommendations).
- **Integration?** Built mobile-web-first so it can embed in the Monzo app
  via webview today, or be rebuilt native against the same content model.
- **Data/compliance?** No accounts, no personal data, no banking APIs in the
  demo. The insight dashboard is illustrative — production would use
  anonymised, aggregated engagement events only.
- **Whose content?** Adapted from the Monzo × First News primary materials;
  the point is that Monzo's existing investment becomes reusable product
  content.
