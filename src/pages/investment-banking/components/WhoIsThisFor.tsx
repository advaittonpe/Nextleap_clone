
import { useState } from "react";
import "./WhoIsThisFor.css";

const audience = [
  "Finance, Commerce & MBA Students",
  "Accountants & CA / CFA / ACCA Candidates",
  "Career Changers Moving into Finance",
  "Banking & Finance Professionals Looking to Upskill",
  "Founders Planning Fundraising or M&A",
];

export default function WhoIsThisFor() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="ib-audience-section">
      <div className="ib-audience-container">

        {/* LEFT IMAGE */}
        <div className="ib-audience-image">
          <img
            src="/images/investment-banking-audience.webp"
            alt="Investment banking and financial market analysis"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div className="ib-audience-content">
          <span className="ib-audience-label">
            WHO IS THIS PROGRAMME FOR?
          </span>

          <h2>Is This Programme Right for You?</h2>

          <p className="ib-audience-intro">
            This course suits learners who want a structured entry into
            investment banking and corporate finance. No prior IB
            experience is needed.
          </p>

          {/* AUDIENCE LIST */}
          <div className="ib-audience-list">
            {audience.map((item, index) => (
              <button
                type="button"
                key={item}
                className={`ib-audience-row ${
                  activeIndex === index ? "active" : ""
                }`}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                aria-pressed={activeIndex === index}
              >
                <span className="ib-audience-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="ib-audience-title">{item}</span>
              </button>
            ))}
          </div>

          {/* PREREQUISITES */}
          <div className="ib-audience-prerequisites">
            <h3>Prerequisites</h3>

            <ul>
              <li>Basic accounting knowledge</li>
              <li>Familiarity with Excel</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
