"use client";

import type { MissionResults } from "@/lib/types";
import { parentRecap } from "@/data/mission";
import { formatMoney } from "@/lib/format";
import styles from "./ParentRecap.module.css";

/**
 * Screen 6 — the parent layer. Calmer, grown-up register: navy/ink
 * accents, real results from the child's mission run.
 */
export default function ParentRecap({
  results,
  onContinue,
}: {
  results: MissionResults;
  onContinue: () => void;
}) {
  const { cashDigital, tracker, bankReady } = results;
  const misconceptions = Array.from(new Set(cashDigital.misconceptions));
  const savingsGoal = bankReady.savingsGoal.trim();

  const resultRows: { emoji: string; label: string; value: string }[] = [
    {
      emoji: "\u{1F4B7}",
      label: "Cash vs digital",
      value: `${cashDigital.score}/${cashDigital.total}`,
    },
    {
      emoji: "\u{1F4CA}",
      label: "Transactions spotted",
      value: `${tracker.score}/${tracker.total}`,
    },
    {
      emoji: "\u{1F3E6}",
      label: "Final balance tracked",
      value: formatMoney(tracker.finalBalancePence),
    },
    {
      emoji: "\u{1F396}️",
      label: "Bank Ready Check",
      value: `${bankReady.correct}/${bankReady.total}`,
    },
  ];

  if (savingsGoal) {
    resultRows.push({
      emoji: "\u{1F3AF}",
      label: "Jamie’s saving goal",
      value: `“${savingsGoal}”`,
    });
  }

  return (
    <>
      <div className={styles.titleBlock}>
        <h1 className="title-lg">{parentRecap.title}</h1>
        <p className="body-text muted">{parentRecap.missionLine}</p>
      </div>

      <section className="card">
        <h2 className={styles.sectionLabel}>What Jamie learned</h2>
        <ul className={styles.learnedList}>
          {parentRecap.learned.map((item) => (
            <li key={item} className={styles.learnedRow}>
              <span className={styles.checkCircle} aria-hidden="true">
                ✓
              </span>
              <span className={styles.learnedText}>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2 className={styles.sectionLabel}>Mission results</h2>
        <div className={styles.resultList}>
          {resultRows.map((row) => (
            <div key={row.label} className={styles.resultRow}>
              <span className={styles.resultEmoji} aria-hidden="true">
                {row.emoji}
              </span>
              <span className={styles.resultLabel}>{row.label}</span>
              <span className={`${styles.resultValue} money`}>{row.value}</span>
            </div>
          ))}
        </div>
      </section>

      {misconceptions.map((misconception) => (
        <section key={misconception} className={`card ${styles.chatCard}`}>
          <h2 className={styles.chatTitle}>Worth a chat: {misconception}</h2>
          <p className={styles.chatBody}>
            This came up during the mission — a lovely opening for a
            conversation, not a mark against Jamie. The starters below can help.
          </p>
        </section>
      ))}

      <section className="card">
        <h2 className={styles.sectionLabel}>{parentRecap.startersTitle}</h2>
        <div className={styles.starterList}>
          {parentRecap.starters.map((starter) => (
            <div key={starter} className={styles.starterRow}>
              <span className={styles.starterIcon} aria-hidden="true">
                {"\u{1F4AC}"}
              </span>
              <p className={styles.starterBubble}>{starter}</p>
            </div>
          ))}
        </div>
      </section>

      <p className="small muted">{parentRecap.note}</p>

      <div className={styles.ctaBlock}>
        <button className="btn btn-primary" onClick={onContinue}>
          {parentRecap.cta}
        </button>
        <p className="small muted center">
          Next in this demo: what Monzo learns
        </p>
      </div>
    </>
  );
}
