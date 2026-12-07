<<<<<<< HEAD
# EMI Loan Calculator

A small React component that calculates the monthly EMI and total interest for a loan.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # unit tests for the maths + validation
npm run build
```

## Features

- Inputs: loan amount, interest rate (% p.a.), tenure (years or months)
- Outputs: monthly EMI, total interest, total payment
- Validation: required, numeric, range-checked, whole-number tenure; errors show after a field is touched and results hide until all inputs are valid
- Accessible: labelled inputs, `aria-invalid`, `role="alert"` errors, `aria-live` results
- Light/dark mode, mobile friendly

## Formula

`EMI = P · r · (1 + r)^n / ((1 + r)^n − 1)` where `r = annual rate / 12 / 100` and `n` is the number of months. At 0% interest it falls back to `P / n`.

Total payment = EMI × n; total interest = total payment − P.

## Limits

| Input  | Range              |
|--------|--------------------|
| Amount | ₹10,000 – ₹10 Cr   |
| Rate   | 0 – 30 %           |
| Tenure | 1–30 years / 1–360 months |

## Structure

- `src/emi.js` – pure functions (`calcEmi`, `validate`), no React, easy to test
- `src/EmiCalculator.jsx` – UI component (`<EmiCalculator defaults={{ amount: "500000" }} />`)
- `src/emi.test.js` – Vitest tests

## Design notes

- Form state is kept as raw strings so users can clear/retype fields; parsing happens only in `validate`.
- Results are derived with `useMemo`, so no duplicated state.
- Rounding is for display only; calculations use full precision.
=======
# -emi-calculator
Free online EMI Calculator to instantly find your monthly loan installment. Enter the loan amount, interest rate, and tenure to see your EMI, total interest, and total payment with a clear principal vs. interest chart. Works for home, car, personal, and education loans. Plan your budget and compare loan options before you apply.
>>>>>>> 5c490b021d79328a73a4f0575d8fade053980635
