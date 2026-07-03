"use client";

import { useState } from "react";
import CoachMessage from "@/components/CoachMessage";
import { cashDigital } from "@/data/mission";
import styles from "./CashDigitalQuiz.module.css";

type Answer = "cash" | "digital";

const TOTAL = cashDigital.statements.length;

export default function CashDigitalQuiz({
  onComplete,
}: {
  onComplete: (result: {
    score: number;
    total: number;
    misconceptions: string[];
  }) => void;
}) {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<Answer | null>(null);
  const [score, setScore] = useState(0);
  const [outcomes, setOutcomes] = useState<boolean[]>([]);
  const [misconceptions, setMisconceptions] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);

  const statement = cashDigital.statements[index];
  const locked = choice !== null;
  const isCorrect = locked && choice === statement.answer;
  const isLast = index === TOTAL - 1;

  function handleChoice(picked: Answer) {
    if (locked) return;
    setChoice(picked);
    const correct = picked === statement.answer;
    setOutcomes((o) => [...o, correct]);
    if (correct) {
      setScore((s) => s + 1);
    } else if (statement.misconception) {
      const m = statement.misconception;
      setMisconceptions((prev) => (prev.includes(m) ? prev : [...prev, m]));
    }
  }

  function handleNext() {
    if (isLast) {
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setChoice(null);
    }
  }

  function choiceClass(option: Answer) {
    const base = `btn btn-choice ${styles.choice}`;
    if (!locked) return base;
    const parts = [base, styles.choiceLocked];
    if (option === statement.answer) {
      // Always highlight the correct answer once locked.
      parts.push(styles.choiceCorrect);
      if (option === choice) parts.push("selected");
    } else if (option === choice) {
      parts.push(styles.choiceWrong);
    } else {
      parts.push(styles.choiceDim);
    }
    return parts.join(" ");
  }

  /* ---------------- results ---------------- */

  if (finished) {
    const tier = score >= 8 ? "high" : score >= 5 ? "mid" : "low";
    const resultEmoji = tier === "high" ? "🏆" : tier === "mid" ? "🌟" : "💪";
    const encouragement =
      tier === "high"
        ? "Superstar sorting!"
        : tier === "mid"
          ? "Great sorting — you're getting it!"
          : "Good effort — tricky ones ahead will make sense!";

    return (
      <>
        <div className={`card center anim-pop`}>
          <div className="stack-12">
            <div className={styles.resultEmoji} aria-hidden="true">
              {resultEmoji}
            </div>
            <div className={`title-xl ${styles.scoreValue}`}>
              {score} / {TOTAL}
            </div>
            <div
              className={styles.dots}
              aria-label={`You got ${score} of ${TOTAL} statements right`}
            >
              {cashDigital.statements.map((s, i) => (
                <span
                  key={s.id}
                  className={`${styles.dot} ${
                    outcomes[i] ? styles.dotRight : styles.dotWrong
                  }`}
                  title={s.text}
                  aria-hidden="true"
                >
                  {outcomes[i] ? "✓" : "✗"}
                </span>
              ))}
            </div>
            <div className="body-text">{encouragement}</div>
          </div>
        </div>

        <CoachMessage tone={tier === "high" ? "success" : "info"}>
          {cashDigital.endCoach[tier]}
        </CoachMessage>

        <button
          className="btn btn-primary"
          onClick={() => onComplete({ score, total: TOTAL, misconceptions })}
        >
          Continue
        </button>
      </>
    );
  }

  /* ---------------- question ---------------- */

  return (
    <>
      <div className={styles.topRow}>
        <span className="eyebrow">{cashDigital.eyebrow}</span>
        <span className={`small muted ${styles.counter}`}>
          {index + 1} of {TOTAL}
        </span>
        <span
          className={`pill ${styles.scorePill}`}
          aria-label={`Score ${score}`}
        >
          ⭐ {score}
        </span>
      </div>

      <p className="muted small">{cashDigital.prompt}</p>

      <div
        key={statement.id}
        className={`card anim-pop ${locked && !isCorrect ? "anim-shake" : ""}`}
      >
        <div className="title-lg">{statement.text}</div>
      </div>

      <div className="btn-row">
        <button
          className={choiceClass("cash")}
          onClick={() => handleChoice("cash")}
          aria-disabled={locked}
          aria-pressed={choice === "cash"}
        >
          <span className={styles.choiceEmoji} aria-hidden="true">
            💷
          </span>
          Cash
        </button>
        <button
          className={choiceClass("digital")}
          onClick={() => handleChoice("digital")}
          aria-disabled={locked}
          aria-pressed={choice === "digital"}
        >
          <span className={styles.choiceEmoji} aria-hidden="true">
            📱
          </span>
          Digital
        </button>
      </div>

      {locked && isCorrect && (
        <CoachMessage tone="success">
          {cashDigital.correctLines[index % cashDigital.correctLines.length]}
        </CoachMessage>
      )}

      {locked && !isCorrect && (
        <CoachMessage tone="hint">
          {cashDigital.wrongIntro} {statement.hint}
        </CoachMessage>
      )}

      {locked && (
        <button className="btn btn-primary anim-pop" onClick={handleNext}>
          {isLast ? "See my score" : "Next"}
        </button>
      )}
    </>
  );
}
