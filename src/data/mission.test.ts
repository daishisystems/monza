/**
 * Content-integrity tests.
 *
 * The mission content is data, but the demo depends on invariants inside it
 * (the Transaction Tracker must land on exactly £123.00, the quiz must have
 * one wrong option, and so on). These tests keep future copy edits from
 * silently breaking the journey — and enforce the safeguarding guardrail.
 */
import { describe, expect, it } from "vitest";
import {
  bankReady,
  cashDigital,
  insights,
  mission,
  parentRecap,
  safetyChallenge,
  transactionTracker,
} from "./mission";

describe("transaction tracker maths", () => {
  it("starts at £80.00 in integer pence", () => {
    expect(transactionTracker.startingBalancePence).toBe(8000);
  });

  it("has 10 transactions that sum to the advertised final balance", () => {
    expect(transactionTracker.transactions).toHaveLength(10);
    const finalBalance = transactionTracker.transactions.reduce(
      (balance, tx) => balance + tx.amountPence,
      transactionTracker.startingBalancePence
    );
    expect(finalBalance).toBe(transactionTracker.finalBalancePence);
    expect(finalBalance).toBe(12300); // £123.00, per the source game
  });

  it("uses integer pence only", () => {
    for (const tx of transactionTracker.transactions) {
      expect(Number.isInteger(tx.amountPence)).toBe(true);
      expect(tx.amountPence).not.toBe(0);
    }
  });
});

describe("cash vs digital worksheet", () => {
  it("keeps all nine statements from Worksheet 1", () => {
    expect(cashDigital.statements).toHaveLength(9);
    const cash = cashDigital.statements.filter((s) => s.answer === "cash");
    const digital = cashDigital.statements.filter(
      (s) => s.answer === "digital"
    );
    expect(cash).toHaveLength(4);
    expect(digital).toHaveLength(5);
  });

  it("gives every statement a hint for the coach", () => {
    for (const s of cashDigital.statements) {
      expect(s.hint.length).toBeGreaterThan(0);
    }
  });
});

describe("bank ready check", () => {
  it("Q1 has exactly three correct options and one distractor", () => {
    const correct = bankReady.q1.options.filter((o) => o.correct);
    expect(correct).toHaveLength(3);
    expect(bankReady.q1.options).toHaveLength(4);
  });

  it("Q2 has exactly one correct option", () => {
    expect(bankReady.q2.options.filter((o) => o.correct)).toHaveLength(1);
  });

  it("Q3's answer is one of its word choices", () => {
    expect(bankReady.q3.options).toContain(bankReady.q3.answer);
  });

  it("awards four badges", () => {
    expect(bankReady.badges).toHaveLength(4);
  });
});

describe("safety challenge", () => {
  it("offers the four options from the starter activity", () => {
    expect(safetyChallenge.options).toHaveLength(4);
    expect(safetyChallenge.options.map((o) => o.id)).toContain("bank");
  });

  it("gives every option a coach reaction", () => {
    for (const o of safetyChallenge.options) {
      expect(o.coach.length).toBeGreaterThan(0);
    }
  });
});

describe("safeguarding guardrail", () => {
  it("never asks about real family finances anywhere in the copy", () => {
    // Collect every string in the content tree and scan for phrasings the
    // money-sensitivity note forbids (asking about the child's real money).
    const strings: string[] = [];
    const collect = (value: unknown): void => {
      if (typeof value === "string") strings.push(value.toLowerCase());
      else if (Array.isArray(value)) value.forEach(collect);
      else if (value && typeof value === "object")
        Object.values(value).forEach(collect);
    };
    collect({
      mission,
      safetyChallenge,
      cashDigital,
      transactionTracker,
      bankReady,
      parentRecap,
      insights,
    });

    const forbidden = [
      "your family's money",
      "your family's bank",
      "your real allowance",
      "your real balance",
      "how much money does your family",
      "does your parent use",
      "your account balance", // real-account phrasing; fictional copy says "your balance" inside the imagined game
    ];
    for (const phrase of forbidden) {
      const hit = strings.find((s) => s.includes(phrase));
      expect(hit, `forbidden phrasing found: "${phrase}" in "${hit}"`).toBe(
        undefined
      );
    }
  });

  it("frames the child journey as imaginary", () => {
    expect(safetyChallenge.prompt.toLowerCase()).toContain("imagine");
    expect(transactionTracker.openingBody.toLowerCase()).toContain("imagine");
  });
});
