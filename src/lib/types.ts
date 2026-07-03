export type SafetyRating = { safety: number; organisation: number };

export type MissionResults = {
  /** keyed by safety option id */
  safetyRatings: Record<string, SafetyRating>;
  cashDigital: { score: number; total: number; misconceptions: string[] };
  tracker: { score: number; total: number; finalBalancePence: number };
  bankReady: { correct: number; total: number; savingsGoal: string };
};

export const emptyResults: MissionResults = {
  safetyRatings: {},
  cashDigital: { score: 0, total: 0, misconceptions: [] },
  tracker: { score: 0, total: 0, finalBalancePence: 0 },
  bankReady: { correct: 0, total: 0, savingsGoal: "" },
};
