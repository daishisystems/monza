# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] — 2026-07-03

### Added

- Complete seven-screen mission journey: Welcome, The £500 Challenge,
  Cash vs Digital, Transaction Tracker, Bank Ready Check, Parent Recap, and
  the Monzo Insight Dashboard.
- Rule-based "Coach Penny" guidance layer with success/hint tones,
  per-question hints, and misconception tracking.
- Monzo-inspired design system (hot coral, soft off-white, rounded cards,
  large touch targets) in a 430px phone frame with a desktop device chrome.
- All learning content centralised in `src/data/mission.ts`, adapted from the
  Monzo × First News primary materials.
- Integer-pence money handling with animated balance count-up in the
  Transaction Tracker (£80.00 → £123.00).
- Content-integrity and safeguarding-guardrail test suite (Vitest).
- ESLint (flat config), Prettier, EditorConfig, and GitHub Actions CI.
