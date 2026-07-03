"use client";

import { mission } from "@/data/mission";
import styles from "./WelcomeScreen.module.css";

/** Compact "what you'll do" preview of the mission's activities. */
const PREVIEW_ITEMS = [
  { emoji: "\u{1F3E6}", label: "Rate the best place to keep £500" },
  { emoji: "\u{1F4B7}", label: "Sort cash vs digital" },
  { emoji: "\u{1F4CA}", label: "Track money in and out" },
  { emoji: "\u{1F396}️", label: "Earn your Bank Ready badges" },
];

export default function WelcomeScreen({ onStart }: { onStart: () => void }) {
  return (
    <>
      <section className="card-coral">
        <div className={styles.heroArt} aria-hidden="true">
          <HeroIllustration />
        </div>
        <div className={styles.heroEyebrow}>Mission 1</div>
        <h1 className={`title-xl ${styles.heroTitle}`}>{mission.title}</h1>
        <p className={styles.heroSubtitle}>{mission.subtitle}</p>
      </section>

      <section className="card">
        <p className="body-text">{mission.intro}</p>
        <ul className={styles.previewList}>
          {PREVIEW_ITEMS.map((item, i) => (
            <li
              key={item.label}
              className={`anim-pop ${styles.previewRow}`}
              style={{ animationDelay: `${140 + i * 90}ms` }}
            >
              <span className={styles.previewEmoji} aria-hidden="true">
                {item.emoji}
              </span>
              <span className={styles.previewLabel}>{item.label}</span>
            </li>
          ))}
        </ul>
        <div className={`small muted ${styles.metaLine}`}>
          Takes about 5 minutes · Step 1 of {mission.childSteps}
        </div>
      </section>

      <div className="spacer" />

      <button type="button" className="btn btn-primary" onClick={onStart}>
        Start mission
      </button>

      <p className="small muted center">
        A NestiFi concept demo · Everything here is imaginary — no real money
        involved.
      </p>
    </>
  );
}

/**
 * Hand-drawn hero: a rounded bank building with a smiling gold coin,
 * white/soft shapes designed to sit on the coral gradient card.
 */
function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 220 140"
      width="216"
      height="137"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="mm-coin-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd86b" />
          <stop offset="1" stopColor="#ffb020" />
        </linearGradient>
      </defs>

      {/* sparkles */}
      <path
        d="M22 18v16M14 26h16"
        stroke="rgba(255,255,255,0.7)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M196 12v12M190 18h12"
        stroke="rgba(255,255,255,0.55)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="206" cy="42" r="3.5" fill="rgba(255,255,255,0.6)" />
      <circle cx="14" cy="72" r="3" fill="rgba(255,255,255,0.5)" />

      {/* bank roof */}
      <path
        d="M26 56 L92 14 L158 56 Z"
        fill="rgba(255,255,255,0.16)"
        stroke="#fff"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <circle cx="92" cy="41" r="7" fill="rgba(255,255,255,0.9)" />

      {/* entablature */}
      <rect
        x="30"
        y="62"
        width="124"
        height="11"
        rx="5.5"
        fill="rgba(255,255,255,0.92)"
      />

      {/* columns */}
      <rect
        x="44"
        y="79"
        width="12"
        height="31"
        rx="6"
        fill="rgba(255,255,255,0.8)"
      />
      <rect
        x="72"
        y="79"
        width="12"
        height="31"
        rx="6"
        fill="rgba(255,255,255,0.8)"
      />
      <rect
        x="100"
        y="79"
        width="12"
        height="31"
        rx="6"
        fill="rgba(255,255,255,0.8)"
      />
      <rect
        x="128"
        y="79"
        width="12"
        height="31"
        rx="6"
        fill="rgba(255,255,255,0.8)"
      />

      {/* base step */}
      <rect
        x="26"
        y="112"
        width="132"
        height="12"
        rx="6"
        fill="rgba(255,255,255,0.92)"
      />

      {/* smiling coin, peeking in front of the bank */}
      <circle
        cx="176"
        cy="94"
        r="30"
        fill="url(#mm-coin-gold)"
        stroke="rgba(255,255,255,0.95)"
        strokeWidth="5"
      />
      <circle
        cx="176"
        cy="94"
        r="22"
        stroke="rgba(122,78,0,0.3)"
        strokeWidth="2.5"
      />
      <circle cx="167" cy="89" r="3.4" fill="#7a4e00" />
      <circle cx="185" cy="89" r="3.4" fill="#7a4e00" />
      <path
        d="M166 100c3 3.8 6.4 5.7 10 5.7s7-1.9 10-5.7"
        stroke="#7a4e00"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="160.5" cy="97" r="2.8" fill="rgba(255,255,255,0.55)" />
      <circle cx="191.5" cy="97" r="2.8" fill="rgba(255,255,255,0.55)" />
    </svg>
  );
}
