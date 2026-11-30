import { useState } from "react";
import "./Calculator.css";

function Calculator() {
  const [belongings, setBelongings] = useState(120000);
  const [limit, setLimit] = useState(80000);

  const gap = Math.max(0, belongings - limit);

  const percent =
    belongings > 0 ? Math.min(100, Math.round((limit / belongings) * 100)) : 0;

  const isGap = gap > 0;

  return (
    <section className="calculator" id="calculator">
      <div className="calculator-panel">
        <div className="calculator-text">
          <p className="section-label">COVERAGE CHECK</p>
          <h2 className="section-heading">
            How much would you get back today?
          </h2>
          <p className="section-text">
            Add up what you own, enter your policy limit and see the gap in
            seconds. No signup needed.
          </p>
        </div>

        <div className="card calculator-card">
          <label className="field">
            <span className="field-label">Value of your belongings</span>
            <input
              type="number"
              className="field-input"
              value={belongings}
              onChange={(e) => setBelongings(Number(e.target.value))}
            />
          </label>

          <label className="field">
            <span className="field-label">Your coverage limit</span>
            <input
              type="number"
              className="field-input"
              value={limit}
              onChange={(e) => setLimit(Number(e.target.value))}
            />
          </label>

          <div className="calculator-result">
            <p className="calculator-result-label">
              {isGap
                ? "You may be underinsured by"
                : "Your limit covers everything"}
            </p>
            <p
              className={`calculator-result-value ${isGap ? "is-gap" : "is-covered"}`}
            >
              ${gap.toLocaleString()}
            </p>
          </div>

          <div className="calculator-coverage">
            <div className="bar">
              <div className="bar-fill" style={{ width: `${percent}%` }}></div>
            </div>
            <p className="calculator-coverage-text">{percent}% covered</p>
          </div>

          <a href="#" className="btn btn-primary">
            Start your inventory
          </a>
        </div>
      </div>
    </section>
  );
}

export default Calculator;
