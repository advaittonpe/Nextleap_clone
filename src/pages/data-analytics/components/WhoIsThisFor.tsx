
import { useState } from "react";
import "./WhoIsThisFor.css";

const audiences = [
  "Students & Graduates",
  "Career Changers",
  "Working Professionals Looking to Upskill",
  "Business Professionals",
  "Entrepreneurs Making Data-Driven Decisions",
  "Anyone Looking to Learn Data Analytics from Scratch",
];

export default function WhoIsThisFor() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="who-section">
      <div className="who-container">

        {/* LEFT IMAGE */}
        <div className="who-image">
          <img
            src="/images/data-analytics-audience.webp"
            alt="Digital human representing data analytics and technology"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div className="who-content">

          <span className="who-label">
            WHO IS THIS PROGRAMME FOR?
          </span>

          <h2>Is This Programme Right for You?</h2>

          <p className="who-description">
            Our Online Data Analytics Course is designed for learners
            from diverse backgrounds who want to develop practical
            analytical skills and build a successful career in data.
          </p>

          {/* AUDIENCE OPTIONS */}
          <div className="who-options">
            {audiences.map((audience, index) => (
              <button
                type="button"
                key={audience}
                className={`who-option ${
                  activeIndex === index ? "active" : ""
                }`}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                aria-pressed={activeIndex === index}
              >
                <span className="who-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="who-option-text">
                  {audience}
                </span>
              </button>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
