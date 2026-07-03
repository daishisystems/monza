import type { ReactNode } from "react";

/**
 * The NestiFi coach — a friendly coin mascot with a speech bubble.
 * tone: "info" (white) | "success" (green tint) | "hint" (gold tint)
 */
export default function CoachMessage({
  children,
  tone = "info",
}: {
  children: ReactNode;
  tone?: "info" | "success" | "hint";
}) {
  const toneClass =
    tone === "success" ? "coach-success" : tone === "hint" ? "coach-hint" : "";
  return (
    <div className={`coach ${toneClass}`}>
      <div className="coach-avatar" aria-hidden="true">
        <CoinFace />
      </div>
      <div>
        <div className="coach-name">Coach Penny</div>
        <div className="coach-bubble">{children}</div>
      </div>
    </div>
  );
}

function CoinFace() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <circle cx="13" cy="13" r="11" fill="#fff" fillOpacity="0.9" />
      <circle
        cx="13"
        cy="13"
        r="11"
        stroke="#B87700"
        strokeOpacity="0.55"
        strokeWidth="1.6"
      />
      <circle cx="9" cy="11" r="1.6" fill="#7A4E00" />
      <circle cx="17" cy="11" r="1.6" fill="#7A4E00" />
      <path
        d="M8.5 15.5c1.4 1.8 3 2.7 4.5 2.7s3.1-.9 4.5-2.7"
        stroke="#7A4E00"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
