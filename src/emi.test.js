import { describe, it, expect } from "vitest";
import { calcEmi, validate } from "./emi.js";

describe("calcEmi", () => {
  it("matches a known value (10L, 8.5%, 10y ≈ 12,398)", () => {
    const { emi } = calcEmi(1000000, 8.5, 120);
    expect(Math.round(emi)).toBe(12399);
  });
  it("handles 0% interest", () => {
    const { emi, totalInterest } = calcEmi(120000, 0, 12);
    expect(emi).toBe(10000);
    expect(totalInterest).toBe(0);
  });
});

describe("validate", () => {
  it("accepts valid input and converts years to months", () => {
    const { values } = validate({ amount: "500000", rate: "9", tenure: "5", unit: "years" });
    expect(values.months).toBe(60);
  });
  it("rejects empty, out-of-range and fractional tenure", () => {
    expect(validate({ amount: "", rate: "9", tenure: "5", unit: "years" }).errors.amount).toBeTruthy();
    expect(validate({ amount: "500000", rate: "99", tenure: "5", unit: "years" }).errors.rate).toBeTruthy();
    expect(validate({ amount: "500000", rate: "9", tenure: "2.5", unit: "years" }).errors.tenure).toBeTruthy();
  });
});
