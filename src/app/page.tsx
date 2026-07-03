"use client";

import { useState } from "react";
import ProgressBar from "@/components/ProgressBar";
import WelcomeScreen from "@/components/WelcomeScreen";
import SafetyChallenge from "@/components/SafetyChallenge";
import CashDigitalQuiz from "@/components/CashDigitalQuiz";
import TransactionTracker from "@/components/TransactionTracker";
import BankReadyCheck from "@/components/BankReadyCheck";
import ParentRecap from "@/components/ParentRecap";
import InsightDashboard from "@/components/InsightDashboard";
import { emptyResults, type MissionResults } from "@/lib/types";
import { parentRecap, insights } from "@/data/mission";

type Stage =
  | "welcome"
  | "safety"
  | "cashDigital"
  | "tracker"
  | "bankReady"
  | "parent"
  | "insights";

/** Child-journey stages shown on the "Step X of 5" progress bar. */
const CHILD_STAGES: Stage[] = [
  "welcome",
  "safety",
  "cashDigital",
  "tracker",
  "bankReady",
];

const STAGE_LABELS: Record<Stage, string> = {
  welcome: "Welcome",
  safety: "The £500 Challenge",
  cashDigital: "Cash vs Digital",
  tracker: "Transaction Tracker",
  bankReady: "Bank Ready Check",
  parent: "Parent recap",
  insights: "Monzo insights",
};

export default function Home() {
  const [stage, setStage] = useState<Stage>("welcome");
  const [results, setResults] = useState<MissionResults>(emptyResults);

  const childIndex = CHILD_STAGES.indexOf(stage);

  return (
    <>
      <header className="app-header">
        <div className="logo-mark" aria-hidden="true">
          £
        </div>
        <div className="logo-word">Money Mission</div>
        <div className="header-slot">
          {stage === "parent" && (
            <span className="chip-navy chip">👨‍👩‍👧 {parentRecap.chip}</span>
          )}
          {stage === "insights" && (
            <span className="chip">📊 {insights.chip}</span>
          )}
        </div>
      </header>

      {childIndex >= 0 && (
        <ProgressBar
          current={childIndex + 1}
          total={CHILD_STAGES.length}
          label={STAGE_LABELS[stage]}
        />
      )}

      <main className="screen" key={stage}>
        {stage === "welcome" && (
          <WelcomeScreen onStart={() => setStage("safety")} />
        )}

        {stage === "safety" && (
          <SafetyChallenge
            onComplete={(safetyRatings) => {
              setResults((r) => ({ ...r, safetyRatings }));
              setStage("cashDigital");
            }}
          />
        )}

        {stage === "cashDigital" && (
          <CashDigitalQuiz
            onComplete={(cashDigital) => {
              setResults((r) => ({ ...r, cashDigital }));
              setStage("tracker");
            }}
          />
        )}

        {stage === "tracker" && (
          <TransactionTracker
            onComplete={(tracker) => {
              setResults((r) => ({ ...r, tracker }));
              setStage("bankReady");
            }}
          />
        )}

        {stage === "bankReady" && (
          <BankReadyCheck
            onComplete={(bankReady) => {
              setResults((r) => ({ ...r, bankReady }));
              setStage("parent");
            }}
          />
        )}

        {stage === "parent" && (
          <ParentRecap
            results={results}
            onContinue={() => setStage("insights")}
          />
        )}

        {stage === "insights" && (
          <InsightDashboard
            onRestart={() => {
              setResults(emptyResults);
              setStage("welcome");
            }}
          />
        )}
      </main>
    </>
  );
}
