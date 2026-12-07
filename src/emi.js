export const LIMITS = {
  amount: { min: 10000, max: 100000000 },
  rate: { min: 0, max: 30 },
  years: { min: 1, max: 30 },
  months: { min: 1, max: 360 },
};

/** EMI = P·r·(1+r)^n / ((1+r)^n − 1), r = annual% / 12 / 100. Handles 0% rate. */
export function calcEmi(principal, annualRate, months) {
  const r = annualRate / 12 / 100;
  const emi =
    r === 0
      ? principal / months
      : (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  const totalPayment = emi * months;
  return { emi, totalPayment, totalInterest: totalPayment - principal };
}

/** Takes raw string inputs, returns { errors, values }. values is null if invalid. */
export function validate({ amount, rate, tenure, unit }) {
  const errors = {};
  const num = (s) => (String(s).trim() === "" ? NaN : Number(s));
  const a = num(amount), r = num(rate), t = num(tenure);
  const tl = LIMITS[unit];

  if (Number.isNaN(a)) errors.amount = "Enter the loan amount";
  else if (a < LIMITS.amount.min || a > LIMITS.amount.max)
    errors.amount = `Amount must be between ${LIMITS.amount.min.toLocaleString("en-IN")} and ${LIMITS.amount.max.toLocaleString("en-IN")}`;

  if (Number.isNaN(r)) errors.rate = "Enter the interest rate";
  else if (r < LIMITS.rate.min || r > LIMITS.rate.max)
    errors.rate = `Rate must be between ${LIMITS.rate.min} and ${LIMITS.rate.max}%`;

  if (Number.isNaN(t)) errors.tenure = "Enter the tenure";
  else if (!Number.isInteger(t)) errors.tenure = "Tenure must be a whole number";
  else if (t < tl.min || t > tl.max)
    errors.tenure = `Tenure must be ${tl.min}–${tl.max} ${unit}`;

  if (Object.keys(errors).length) return { errors, values: null };
  return { errors, values: { amount: a, rate: r, months: unit === "years" ? t * 12 : t } };
}
