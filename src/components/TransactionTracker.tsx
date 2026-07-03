"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import CoachMessage from "@/components/CoachMessage";
import { transactionTracker } from "@/data/mission";
import { formatMoney, formatSigned } from "@/lib/format";
import styles from "./TransactionTracker.module.css";

type Phase = "opening" | "play" | "statement";
type Direction = "in" | "out";

type ConfettiPiece = {
  left: number;
  color: string;
  delay: number;
  duration: number;
};

const CONFETTI_COLORS = [
  "var(--coral)",
  "var(--gold)",
  "var(--green)",
  "var(--blue)",
  "#e02d74",
];

const { transactions, startingBalancePence } = transactionTracker;
const TOTAL = transactions.length;

/** Running balance after each transaction, in integer pence. */
const RUNNING_BALANCES: number[] = (() => {
  let balance = startingBalancePence;
  return transactions.map((t) => (balance += t.amountPence));
})();

export default function TransactionTracker({
  onComplete,
}: {
  onComplete: (result: {
    score: number;
    total: number;
    finalBalancePence: number;
  }) => void;
}) {
  const [phase, setPhase] = useState<Phase>("opening");
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<Direction | null>(null);
  const [wasCorrect, setWasCorrect] = useState(false);
  const [balancePence, setBalancePence] = useState(startingBalancePence);
  const [displayPence, setDisplayPence] = useState(startingBalancePence);
  const [counting, setCounting] = useState(false);
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);

  const rafRef = useRef<number | null>(null);

  /* Count the balance from old → new over ~700ms on integer pence. */
  const animateBalance = useCallback((from: number, to: number) => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    setCounting(true);
    const duration = 700;
    let startTs: number | null = null;
    const step = (ts: number) => {
      if (startTs === null) startTs = ts;
      const t = Math.min((ts - startTs) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayPence(Math.round(from + (to - from) * eased));
      if (t < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        rafRef.current = null;
        setCounting(false);
      }
    };
    rafRef.current = requestAnimationFrame(step);
  }, []);

  /* Cancel any in-flight count-up if the screen unmounts. */
  useEffect(
    () => () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    },
    []
  );

  /* Confetti for Bank Statement Day — randomness only after mount. */
  useEffect(() => {
    if (phase !== "statement") return;
    setConfetti(
      Array.from({ length: 28 }, (_, i) => ({
        left: Math.random() * 100,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        delay: Math.random() * 1.1,
        duration: 2.3 + Math.random() * 1.3,
      }))
    );
  }, [phase]);

  const tx = transactions[Math.min(index, TOTAL - 1)];
  const truth: Direction = tx.amountPence >= 0 ? "in" : "out";
  const processedCount = picked === null ? index : index + 1;
  const feedItems = transactions.slice(0, processedCount).reverse();
  const isLast = index === TOTAL - 1;

  function handleAnswer(choice: Direction) {
    if (picked !== null) return;
    const correct = choice === truth;
    setPicked(choice);
    setWasCorrect(correct);
    if (correct) setScore((s) => s + 1);
    // The bank records it correctly regardless of the guess.
    const from = balancePence;
    const to = from + tx.amountPence;
    setBalancePence(to);
    animateBalance(from, to);
  }

  function handleNext() {
    if (isLast) {
      setPhase("statement");
    } else {
      setIndex((i) => i + 1);
      setPicked(null);
    }
  }

  function choiceClass(dir: Direction): string {
    if (picked === null) return "";
    if (dir === picked) {
      return wasCorrect ? styles.choiceCorrect : styles.choiceWrong;
    }
    // reveal the right answer when the guess was wrong
    if (dir === truth) return styles.choiceCorrect;
    return "";
  }

  /* ---------------- opening: a bank-notification letter ---------------- */

  if (phase === "opening") {
    return (
      <>
        <div className={`card anim-pop ${styles.letter}`}>
          <div className={styles.letterMeta}>
            <span className="eyebrow">New message</span>
            <span className="chip" aria-hidden="true">
              🏦 Your bank
            </span>
          </div>
          <div className="title-lg">📬 {transactionTracker.openingTitle}</div>
          <p className="body-text">{transactionTracker.openingBody}</p>
          <div className="card-coral">
            <div className="balance-label">Starting balance</div>
            <div className="balance-value money">
              {formatMoney(startingBalancePence)}
            </div>
          </div>
        </div>
        <button className="btn btn-primary" onClick={() => setPhase("play")}>
          Open my account
        </button>
      </>
    );
  }

  /* ---------------- statement: Bank Statement Day ---------------- */

  if (phase === "statement") {
    return (
      <>
        {confetti.length > 0 && (
          <div className="confetti-layer" aria-hidden="true">
            {confetti.map((p, i) => (
              <span
                key={i}
                className="confetti-piece"
                style={{
                  left: `${p.left}%`,
                  background: p.color,
                  animationDelay: `${p.delay}s`,
                  animationDuration: `${p.duration}s`,
                }}
              />
            ))}
          </div>
        )}

        <div className={`card-dark anim-pop ${styles.hero}`}>
          <div className={`eyebrow ${styles.heroEyebrow}`}>
            {transactionTracker.endTitle}
          </div>
          <div className="balance-label">Final balance</div>
          <div className={`balance-value money ${styles.heroBalance}`}>
            {formatMoney(transactionTracker.finalBalancePence)}
          </div>
          <div className={styles.heroLine}>
            You spotted {score} of {TOTAL} correctly
          </div>
        </div>

        <div className={`card ${styles.statementCard}`}>
          <div className={styles.stmtOpening}>
            <span className="small muted">Starting balance</span>
            <span className="small money">
              {formatMoney(startingBalancePence)}
            </span>
          </div>
          {transactions.map((t, i) => (
            <div key={t.id} className={`list-row ${styles.stmtRow}`}>
              <div className="row-emoji" aria-hidden="true">
                {t.emoji}
              </div>
              <div className="row-main">
                <div className="row-title">{t.title}</div>
                <div className="row-sub money">
                  Balance {formatMoney(RUNNING_BALANCES[i])}
                </div>
              </div>
              <div
                className={`money ${
                  t.amountPence >= 0 ? "amount-in" : "amount-out"
                }`}
              >
                {formatSigned(t.amountPence)}
              </div>
            </div>
          ))}
          <hr className="divider" />
          <div className={styles.finalRow}>
            <span>Final balance</span>
            <span className="money">
              {formatMoney(transactionTracker.finalBalancePence)}
            </span>
          </div>
        </div>

        <CoachMessage tone="success">
          {transactionTracker.endCoach}
        </CoachMessage>

        <button
          className="btn btn-primary"
          onClick={() =>
            onComplete({
              score,
              total: TOTAL,
              finalBalancePence: transactionTracker.finalBalancePence,
            })
          }
        >
          Continue
        </button>
      </>
    );
  }

  /* ---------------- play: one transaction at a time ---------------- */

  return (
    <>
      <div className="card-coral">
        <div className={styles.balanceMeta}>
          <span className={styles.metaPill}>
            {index + 1} of {TOTAL}
          </span>
          <span className={styles.metaPill}>⭐ Score {score}</span>
        </div>
        <div className="balance-label">Your balance</div>
        <div
          className={`balance-value money ${counting ? styles.pulse : ""}`}
          aria-live="polite"
        >
          {formatMoney(displayPence)}
        </div>
      </div>

      <div
        key={tx.id}
        className={`card anim-pop ${
          picked !== null && !wasCorrect ? "anim-shake" : ""
        }`}
      >
        <div className={styles.txHeader}>
          <div className={styles.txEmoji} aria-hidden="true">
            {tx.emoji}
          </div>
          <div className="row-main">
            <div className="title-md">{tx.title}</div>
            <div className="body-text muted">{tx.description}</div>
          </div>
        </div>
        <div
          className={`money ${styles.txAmount} ${
            tx.amountPence >= 0 ? "amount-in" : "amount-out"
          }`}
        >
          {formatSigned(tx.amountPence)}
        </div>
      </div>

      <div className="title-md center">{transactionTracker.question}</div>

      <div className="btn-row">
        <button
          className={`btn btn-choice ${choiceClass("in")}`}
          onClick={() => handleAnswer("in")}
          disabled={picked !== null}
        >
          ⬆️ Money in
        </button>
        <button
          className={`btn btn-choice ${choiceClass("out")}`}
          onClick={() => handleAnswer("out")}
          disabled={picked !== null}
        >
          ⬇️ Money out
        </button>
      </div>

      {picked !== null && (
        <>
          <CoachMessage tone={wasCorrect ? "success" : "hint"}>
            {wasCorrect
              ? truth === "in"
                ? transactionTracker.correctIn
                : transactionTracker.correctOut
              : truth === "in"
                ? transactionTracker.wrongIn
                : transactionTracker.wrongOut}
          </CoachMessage>
          <button className="btn btn-primary" onClick={handleNext}>
            {isLast ? "Open my statement" : "Next"}
          </button>
        </>
      )}

      {feedItems.length > 0 && (
        <div className="stack-8">
          <div className="eyebrow">Your transactions</div>
          {feedItems.map((t) => (
            <div key={t.id} className="list-row anim-pop">
              <div className="row-emoji" aria-hidden="true">
                {t.emoji}
              </div>
              <div className="row-main">
                <div className="row-title">{t.title}</div>
              </div>
              <div
                className={`money ${
                  t.amountPence >= 0 ? "amount-in" : "amount-out"
                }`}
              >
                {formatSigned(t.amountPence)}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
