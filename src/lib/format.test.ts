import { describe, expect, it } from "vitest";
import { formatMoney, formatSigned } from "./format";

describe("formatMoney", () => {
  it("formats whole pounds", () => {
    expect(formatMoney(8000)).toBe("£80.00");
  });

  it("formats pounds and pence", () => {
    expect(formatMoney(12300)).toBe("£123.00");
    expect(formatMoney(2550)).toBe("£25.50");
  });

  it("pads single-digit pence", () => {
    expect(formatMoney(905)).toBe("£9.05");
  });

  it("formats negative amounts with a typographic minus", () => {
    expect(formatMoney(-920)).toBe("−£9.20");
  });

  it("formats zero", () => {
    expect(formatMoney(0)).toBe("£0.00");
  });
});

describe("formatSigned", () => {
  it("prefixes money-in with a plus", () => {
    expect(formatSigned(2550)).toBe("+£25.50");
  });

  it("keeps the minus for money-out", () => {
    expect(formatSigned(-680)).toBe("−£6.80");
  });
});
