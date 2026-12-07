import { useMemo, useState } from "react";
import { calcEmi, validate } from "./emi.js";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function Field({ id, label, error, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      <p className="error" id={`${id}-err`} role="alert">{error || "\u00A0"}</p>
    </div>
  );
}

export default function EmiCalculator({ defaults = {} }) {
  const [form, setForm] = useState({
    amount: "1000000",
    rate: "8.5",
    tenure: "10",
    unit: "years",
    ...defaults,
  });
  const [touched, setTouched] = useState({});

  const { errors, values } = useMemo(() => validate(form), [form]);
  const result = useMemo(
    () => (values ? calcEmi(values.amount, values.rate, values.months) : null),
    [values]
  );

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const blur = (k) => () => setTouched((t) => ({ ...t, [k]: true }));
  const err = (k) => (touched[k] ? errors[k] : "");
  const aria = (k) => ({
    "aria-invalid": Boolean(err(k)),
    "aria-describedby": `${k}-err`,
    onBlur: blur(k),
  });

  return (
    <form className="emi" onSubmit={(e) => e.preventDefault()} noValidate>
      <h1>EMI Calculator</h1>

      <Field id="amount" label="Loan amount (₹)" error={err("amount")}>
        <input id="amount" type="number" inputMode="decimal" value={form.amount}
          onChange={set("amount")} {...aria("amount")} />
      </Field>

      <Field id="rate" label="Interest rate (% per year)" error={err("rate")}>
        <input id="rate" type="number" inputMode="decimal" step="0.05" value={form.rate}
          onChange={set("rate")} {...aria("rate")} />
      </Field>

      <Field id="tenure" label="Tenure" error={err("tenure")}>
        <div className="tenure">
          <input id="tenure" type="number" inputMode="numeric" value={form.tenure}
            onChange={set("tenure")} {...aria("tenure")} />
          <select aria-label="Tenure unit" value={form.unit} onChange={set("unit")}>
            <option value="years">Years</option>
            <option value="months">Months</option>
          </select>
        </div>
      </Field>

      <section className="out" aria-live="polite">
        {result ? (
          <>
            <div className="emi-val">
              <span>Monthly EMI</span>
              <strong>{inr.format(result.emi)}</strong>
            </div>
            <dl>
              <div><dt>Total interest</dt><dd>{inr.format(result.totalInterest)}</dd></div>
              <div><dt>Total payment</dt><dd>{inr.format(result.totalPayment)}</dd></div>
            </dl>
          </>
        ) : (
          <p className="hint">Fix the highlighted fields to see your EMI.</p>
        )}
      </section>
    </form>
  );
}
