"use client";

import { insights } from "@/data/mission";
import styles from "./InsightDashboard.module.css";

/**
 * Screen 7 — Monzo Insight Dashboard (demo/admin view, not child-facing).
 * Shows anonymised, illustrative engagement insights and the NestiFi
 * commercial story, then lets the presenter restart the demo.
 */
export default function InsightDashboard({
  onRestart,
}: {
  onRestart: () => void;
}) {
  return (
    <>
      {/* Hero */}
      <section className="card-dark stack-8">
        <div className={`eyebrow ${styles.heroEyebrow}`}>NestiFi × Monzo</div>
        <h1 className="title-lg">{insights.title}</h1>
        <p className={`small ${styles.heroSubtitle}`}>{insights.subtitle}</p>
      </section>

      {/* Metrics */}
      <section className="stat-grid" aria-label="Engagement metrics">
        {insights.metrics.map((metric, i) => {
          const parsed = parseInt(metric.value, 10);
          const pct = Number.isFinite(parsed)
            ? Math.min(100, Math.max(0, parsed))
            : 0;
          return (
            <div
              key={metric.label}
              className="stat-card anim-pop"
              style={{ animationDelay: `${i * 90}ms` }}
            >
              <div className="stat-value">{metric.value}</div>
              <div className="stat-label">{metric.label}</div>
              <div className={styles.miniTrack} aria-hidden="true">
                <div
                  className={styles.miniFill}
                  style={{
                    width: `${pct}%`,
                    animationDelay: `${200 + i * 90}ms`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </section>

      {/* Most common misconception */}
      <section className={`card stack-8 ${styles.goldCard}`}>
        <div className={`${styles.calloutLabel} ${styles.goldLabel}`}>
          {insights.misconception.label}
        </div>
        <p className="title-md">{insights.misconception.text}</p>
      </section>

      {/* Recommended next mission */}
      <section className={`card ${styles.coralCard}`}>
        <div className={styles.nextRow}>
          <div className={`${styles.nextMain} stack-8`}>
            <div className={`${styles.calloutLabel} ${styles.coralLabel}`}>
              {insights.nextMission.label}
            </div>
            <p className="title-md">{insights.nextMission.text}</p>
          </div>
          <div className={styles.arrowBubble} aria-hidden="true">
            →
          </div>
        </div>
      </section>

      {/* NestiFi note */}
      <section className="card stack-8">
        <div className={styles.wordmark}>
          NestiFi
          <span className={styles.wordmarkDot} aria-hidden="true" />
        </div>
        <p className="body-text">{insights.nestifiNote}</p>
      </section>

      {/* Next recommended modules */}
      <section className="stack-12">
        <h2 className="title-md">{insights.modulesTitle}</h2>
        <div className={styles.pillWrap}>
          {insights.modules.map((module) => (
            <span key={module} className="pill">
              {module}
            </span>
          ))}
        </div>
      </section>

      {/* Restart */}
      <div className="stack-12">
        <button type="button" className="btn btn-primary" onClick={onRestart}>
          Restart demo
        </button>
        <p className="small muted center">
          Prototype — all insight data is illustrative.
        </p>
      </div>
    </>
  );
}
