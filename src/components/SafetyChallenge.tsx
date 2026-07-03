"use client";

import { useState } from "react";
import { safetyChallenge } from "@/data/mission";
import type { SafetyRating } from "@/lib/types";
import StarRating from "@/components/StarRating";
import CoachMessage from "@/components/CoachMessage";
import styles from "./SafetyChallenge.module.css";

const { options, criteria } = safetyChallenge;

/** Last sentence of the prompt — a lighter header for repeat views. */
const compactPrompt =
  safetyChallenge.prompt.split(". ").pop() ?? safetyChallenge.prompt;

type Phase = "rating" | "summary";

export default function SafetyChallenge({
  onComplete,
}: {
  onComplete: (ratings: Record<string, SafetyRating>) => void;
}) {
  const [phase, setPhase] = useState<Phase>("rating");
  const [index, setIndex] = useState(0);
  const [safety, setSafety] = useState(0);
  const [organisation, setOrganisation] = useState(0);
  const [ratings, setRatings] = useState<Record<string, SafetyRating>>({});

  const option = options[index];
  const isLast = index === options.length - 1;
  const canAdvance = safety > 0 && organisation > 0;

  function handleAdvance() {
    if (!canAdvance) return;
    setRatings((r) => ({ ...r, [option.id]: { safety, organisation } }));
    setSafety(0);
    setOrganisation(0);
    if (isLast) {
      setPhase("summary");
    } else {
      setIndex((i) => i + 1);
    }
  }

  if (phase === "summary") {
    return (
      <>
        <div className="stack-8">
          <div className="eyebrow">{safetyChallenge.eyebrow}</div>
          <h1 className="title-lg">Your verdict</h1>
          <p className="small muted">{safetyChallenge.prompt}</p>
        </div>

        <div className="card anim-pop">
          <div className={styles.summaryList}>
            {options.map((opt, i) => {
              const r = ratings[opt.id];
              const isBank = opt.id === "bank";
              return (
                <div
                  key={opt.id}
                  className={`${styles.summaryRow} ${
                    isBank ? styles.summaryRowBank : ""
                  }`}
                  style={{ animationDelay: `${i * 90}ms` }}
                >
                  <div className={styles.summaryEmoji} aria-hidden="true">
                    {opt.emoji}
                  </div>
                  <div className={styles.summaryMain}>
                    <div className={styles.summaryText}>{opt.text}</div>
                    <div className={styles.summaryScores}>
                      <span
                        aria-label={`${criteria.safety.label}: ${
                          r?.safety ?? 0
                        } out of 5`}
                      >
                        🛡️ {r?.safety ?? 0}/5
                      </span>
                      {" · "}
                      <span
                        aria-label={`${criteria.organisation.label}: ${
                          r?.organisation ?? 0
                        } out of 5`}
                      >
                        📒 {r?.organisation ?? 0}/5
                      </span>
                    </div>
                    {isBank && (
                      <div className={styles.bankChipWrap}>
                        <span className="chip">Keeps a record 🏦</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <CoachMessage tone="success">
          {safetyChallenge.summaryCoach}
        </CoachMessage>

        <div className={`card-dark anim-bounce ${styles.quoteCard}`}>
          <div className={styles.quoteMark} aria-hidden="true">
            “
          </div>
          <div className={styles.quoteLabel}>💡 The big idea</div>
          <p className={styles.quoteText}>{safetyChallenge.bigIdea}</p>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={() => onComplete(ratings)}
        >
          Continue
        </button>
      </>
    );
  }

  return (
    <>
      <div className="stack-8">
        <div className="eyebrow">{safetyChallenge.eyebrow}</div>
        {index === 0 ? (
          <>
            <h1 className="title-lg">{safetyChallenge.prompt}</h1>
            <p className="small muted">{safetyChallenge.instruction}</p>
          </>
        ) : (
          <h1 className="title-lg">{compactPrompt}</h1>
        )}
      </div>

      <div className={styles.ideaMeta}>
        <span className="small muted">
          Idea {index + 1} of {options.length}
        </span>
        <div className={styles.dots} aria-hidden="true">
          {options.map((opt, i) => (
            <span
              key={opt.id}
              className={`${styles.dot} ${
                i === index ? styles.dotActive : i < index ? styles.dotDone : ""
              }`}
            />
          ))}
        </div>
      </div>

      <div key={option.id} className="card anim-pop">
        <div className="stack-16">
          <div className={styles.optionHead}>
            <div className={styles.optionEmoji} aria-hidden="true">
              {option.emoji}
            </div>
            <div className="title-md">{option.text}</div>
          </div>

          <hr className="divider" />

          <StarRating
            label={criteria.safety.label}
            question={criteria.safety.question}
            value={safety}
            onChange={setSafety}
          />

          <StarRating
            label={criteria.organisation.label}
            question={criteria.organisation.question}
            value={organisation}
            onChange={setOrganisation}
          />
        </div>
      </div>

      {canAdvance && (
        <CoachMessage key={`${option.id}-coach`}>{option.coach}</CoachMessage>
      )}

      <button
        type="button"
        className="btn btn-primary"
        disabled={!canAdvance}
        onClick={handleAdvance}
      >
        {isLast ? "See the comparison" : "Next idea"}
      </button>
    </>
  );
}
