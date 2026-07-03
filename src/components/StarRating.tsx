"use client";

/**
 * 1–5 star rating with a label and helper question.
 * Large touch targets; stars pop when tapped.
 */
export default function StarRating({
  label,
  question,
  value,
  onChange,
}: {
  label: string;
  question: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="stack-8">
      <div>
        <div className="title-md">{label}</div>
        <div className="small muted">{question}</div>
      </div>
      <div className="stars" role="radiogroup" aria-label={label}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            aria-label={`${n} out of 5 stars`}
            className={`star-btn ${n <= value ? "filled" : ""}`}
            onClick={() => onChange(n)}
          >
            ★
          </button>
        ))}
      </div>
    </div>
  );
}
