"use client";

import { useEffect, useRef, useState } from "react";
import CoachMessage from "@/components/CoachMessage";
import Badge from "@/components/Badge";
import { bankReady } from "@/data/mission";
import styles from "./BankReadyCheck.module.css";

type Step = "q1" | "q2" | "q3" | "q4" | "done";

type ConfettiPiece = {
  left: number;
  delay: number;
  size: number;
  color: string;
};

const CONFETTI_COLORS = ["#FF4F40", "#FFB020", "#0EA47E", "#3D7BF4", "#E02D74"];

const STEP_NUMBER: Record<Exclude<Step, "done">, number> = {
  q1: 1,
  q2: 2,
  q3: 3,
  q4: 4,
};

function QuestionHeader({ n, question }: { n: number; question: string }) {
  return (
    <div className="stack-8">
      <div className={styles.headerRow}>
        <span className="eyebrow">{bankReady.eyebrow}</span>
        <span className={`small muted ${styles.qCount}`}>
          Question {n} of 4
        </span>
      </div>
      <h2 className="title-lg">{question}</h2>
    </div>
  );
}

export default function BankReadyCheck({
  onComplete,
}: {
  onComplete: (result: {
    correct: number;
    total: number;
    savingsGoal: string;
  }) => void;
}) {
  const [step, setStep] = useState<Step>("q1");
  const [score, setScore] = useState(0);

  /* Q1 — multi-select */
  const [q1Selected, setQ1Selected] = useState<string[]>([]);
  const [q1Result, setQ1Result] = useState<"correct" | "wrong" | null>(null);

  /* Q2 — single choice */
  const [q2Picked, setQ2Picked] = useState<string | null>(null);

  /* Q3 — fill the blank */
  const [q3Picked, setQ3Picked] = useState<string | null>(null);
  const [q3Revealed, setQ3Revealed] = useState(false);
  const q3Timer = useRef<number | null>(null);

  /* Q4 — open text */
  const [goal, setGoal] = useState("");
  const [q4Submitted, setQ4Submitted] = useState(false);

  /* Celebration confetti — generated after mount, hydration-safe */
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    return () => {
      if (q3Timer.current !== null) window.clearTimeout(q3Timer.current);
    };
  }, []);

  useEffect(() => {
    if (step !== "done") return;
    setConfetti(
      Array.from({ length: 44 }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 1.6,
        size: 7 + Math.random() * 7,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      }))
    );
  }, [step]);

  /* ---------------- Q1 handlers ---------------- */

  const q1Checked = q1Result !== null;

  function toggleQ1(id: string) {
    if (q1Checked) return;
    setQ1Selected((sel) =>
      sel.includes(id) ? sel.filter((s) => s !== id) : [...sel, id]
    );
  }

  function checkQ1() {
    const correctIds = bankReady.q1.options
      .filter((o) => o.correct)
      .map((o) => o.id);
    const exact =
      q1Selected.length === correctIds.length &&
      correctIds.every((id) => q1Selected.includes(id));
    if (exact) setScore((s) => s + 1);
    setQ1Result(exact ? "correct" : "wrong");
  }

  /* ---------------- Q2 handler ---------------- */

  function pickQ2(id: string, correct: boolean) {
    if (q2Picked !== null) return;
    setQ2Picked(id);
    if (correct) setScore((s) => s + 1);
  }

  const q2PickedOption = bankReady.q2.options.find((o) => o.id === q2Picked);
  const q2Right = q2PickedOption?.correct === true;

  /* ---------------- Q3 handler ---------------- */

  const q3Right = q3Picked === bankReady.q3.answer;
  const q3Done = q3Picked !== null && (q3Right || q3Revealed);

  function pickQ3(word: string) {
    if (q3Picked !== null) return;
    setQ3Picked(word);
    if (word === bankReady.q3.answer) {
      setScore((s) => s + 1);
    } else {
      q3Timer.current = window.setTimeout(() => setQ3Revealed(true), 1000);
    }
  }

  /* ================= Q1 ================= */

  if (step === "q1") {
    return (
      <>
        <QuestionHeader n={STEP_NUMBER.q1} question={bankReady.q1.question} />

        {!q1Checked && <CoachMessage>{bankReady.intro}</CoachMessage>}

        <div className="stack-12">
          {bankReady.q1.options.map((opt) => {
            const selected = q1Selected.includes(opt.id);
            let stateClass = "";
            if (q1Checked) {
              if (opt.correct) stateClass = "correct";
              else if (selected) stateClass = "wrong";
            } else if (selected) {
              stateClass = "selected";
            }
            const tick = q1Checked
              ? opt.correct
                ? "✓"
                : selected
                  ? "✕"
                  : ""
              : selected
                ? "✓"
                : "";
            return (
              <button
                key={opt.id}
                type="button"
                className={`option-row ${stateClass}`}
                aria-pressed={selected}
                disabled={q1Checked}
                onClick={() => toggleQ1(opt.id)}
              >
                <span className="tickbox" aria-hidden="true">
                  {tick}
                </span>
                <span>{opt.text}</span>
              </button>
            );
          })}
        </div>

        {q1Checked && (
          <CoachMessage tone={q1Result === "correct" ? "success" : "hint"}>
            {q1Result === "correct"
              ? bankReady.q1.coachCorrect
              : bankReady.q1.coachWrong}
          </CoachMessage>
        )}

        {!q1Checked ? (
          <button
            type="button"
            className="btn btn-primary"
            disabled={q1Selected.length === 0}
            onClick={checkQ1}
          >
            Check my answers
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-primary anim-pop"
            onClick={() => setStep("q2")}
          >
            Next
          </button>
        )}
      </>
    );
  }

  /* ================= Q2 ================= */

  if (step === "q2") {
    const answered = q2Picked !== null;
    return (
      <>
        <QuestionHeader n={STEP_NUMBER.q2} question={bankReady.q2.question} />

        <div className="stack-12">
          {bankReady.q2.options.map((opt) => {
            let stateClass = "";
            if (answered) {
              if (opt.correct) stateClass = "correct";
              else if (opt.id === q2Picked) stateClass = "wrong";
            }
            const tick = answered
              ? opt.correct
                ? "✓"
                : opt.id === q2Picked
                  ? "✕"
                  : ""
              : "";
            return (
              <button
                key={opt.id}
                type="button"
                className={`option-row ${stateClass}`}
                disabled={answered}
                onClick={() => pickQ2(opt.id, opt.correct)}
              >
                <span className="tickbox" aria-hidden="true">
                  {tick}
                </span>
                <span>{opt.text}</span>
              </button>
            );
          })}
        </div>

        {answered && (
          <CoachMessage tone={q2Right ? "success" : "hint"}>
            {q2Right ? bankReady.q2.coachCorrect : bankReady.q2.coachWrong}
          </CoachMessage>
        )}

        {answered && (
          <button
            type="button"
            className="btn btn-primary anim-pop"
            onClick={() => setStep("q3")}
          >
            Next
          </button>
        )}
      </>
    );
  }

  /* ================= Q3 ================= */

  if (step === "q3") {
    const answered = q3Picked !== null;
    const showWrongWord = answered && !q3Right && !q3Revealed;
    const blankWord = !answered
      ? ""
      : q3Right || q3Revealed
        ? bankReady.q3.answer
        : q3Picked;
    const blankClass = !answered
      ? ""
      : showWrongWord
        ? `${styles.blankWrong} anim-shake`
        : `${styles.blankCorrect} anim-pop`;

    return (
      <>
        <QuestionHeader n={STEP_NUMBER.q3} question={bankReady.q3.question} />

        <div className="card">
          <p className={styles.sentence}>
            {bankReady.q3.sentenceBefore}
            <span
              key={blankWord || "empty"}
              className={`${styles.blank} ${blankClass}`}
              aria-label={blankWord || "blank"}
            >
              {blankWord || " "}
            </span>
            {bankReady.q3.sentenceAfter}
          </p>
        </div>

        <div className={styles.wordRow}>
          {bankReady.q3.options.map((word) => (
            <button
              key={word}
              type="button"
              className={`btn btn-choice ${styles.wordBtn} ${
                q3Picked === word ? "selected" : ""
              }`}
              disabled={answered}
              onClick={() => pickQ3(word)}
            >
              {word}
            </button>
          ))}
        </div>

        {answered && (
          <CoachMessage tone={q3Right ? "success" : "hint"}>
            {q3Right ? bankReady.q3.coachCorrect : bankReady.q3.coachWrong}
          </CoachMessage>
        )}

        {q3Done && (
          <button
            type="button"
            className="btn btn-primary anim-pop"
            onClick={() => setStep("q4")}
          >
            Next
          </button>
        )}
      </>
    );
  }

  /* ================= Q4 ================= */

  if (step === "q4") {
    return (
      <>
        <QuestionHeader n={STEP_NUMBER.q4} question={bankReady.q4.question} />

        <form
          className="stack-16"
          onSubmit={(e) => {
            e.preventDefault();
            if (!q4Submitted && goal.trim().length > 0) setQ4Submitted(true);
          }}
        >
          <div className="stack-8">
            <input
              type="text"
              className="text-input"
              placeholder={bankReady.q4.placeholder}
              maxLength={40}
              value={goal}
              readOnly={q4Submitted}
              enterKeyHint="done"
              onChange={(e) => setGoal(e.target.value)}
              aria-label={bankReady.q4.question}
            />
            <div className="small muted">{bankReady.q4.hint}</div>
          </div>

          {q4Submitted && (
            <CoachMessage tone="success">
              {bankReady.q4.coachReply}
            </CoachMessage>
          )}

          {!q4Submitted ? (
            <button
              type="submit"
              className="btn btn-primary"
              disabled={goal.trim().length === 0}
            >
              Done
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-primary anim-pop"
              onClick={() => setStep("done")}
            >
              Finish
            </button>
          )}
        </form>
      </>
    );
  }

  /* ================= Celebration ================= */

  const savingsGoal = goal.trim();

  return (
    <>
      <div className="confetti-layer" aria-hidden="true">
        {confetti.map((p, i) => (
          <div
            key={i}
            className="confetti-piece"
            style={{
              left: `${p.left}%`,
              background: p.color,
              width: p.size,
              height: p.size * 1.5,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="center stack-8">
        <div className={`${styles.bigEmoji} anim-bounce`} aria-hidden="true">
          🎉
        </div>
        <h2 className="title-xl">{bankReady.endTitle}</h2>
      </div>

      <div className="badge-grid">
        {bankReady.badges.map((badge, i) => (
          <Badge
            key={badge.id}
            emoji={badge.emoji}
            label={badge.label}
            delay={i * 120}
          />
        ))}
      </div>

      <div className="card stack-12">
        <p className="body-text">{bankReady.endBody}</p>
        {savingsGoal && (
          <div>
            <span className="pill">🎯 Saving for: {savingsGoal}</span>
          </div>
        )}
      </div>

      <div className="spacer" />

      <button
        type="button"
        className="btn btn-primary"
        onClick={() =>
          onComplete({ correct: score + 1, total: 4, savingsGoal })
        }
      >
        Show my grown-up
      </button>
    </>
  );
}
