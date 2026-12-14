
import { useState } from "react";
import "./WhoIsThisFor.css";

const audiences = [
  "Students & Graduates",
  "Career Changers",
  "Software Professionals Looking to Upskill",
  "Data Analysts Transitioning to Data Science",
  "Business Professionals Interested in AI",
  "Anyone Looking to Learn Data Science",
];

export default function WhoIsThisFor() {
  const [activeItem, setActiveItem] = useState(0);

  return (
    <section className="ds-audience-section">
      <div className="ds-audience-container">

        {/* LEFT IMAGE */}

        <div className="ds-audience-image">
          <img
            src="/images/data-science-audience.webp"
            alt="AI robot representing data science and artificial intelligence"
          />
        </div>

        {/* RIGHT CONTENT */}

        <div className="ds-audience-content">

          <span className="ds-audience-label">
            WHO IS THIS PROGRAMME FOR?
          </span>

          <h2>Who Should Join This Programme?</h2>

          <p className="ds-audience-description">
            Whether you're starting your career, transitioning into AI,
            or looking to advance your technical expertise, this programme
            is designed to help you build practical data science and
            machine learning skills for today's technology-driven industries.
          </p>

          <div className="ds-audience-list">
            {audiences.map((audience, index) => (
              <button
                type="button"
                key={audience}
                className={`ds-audience-item ${
                  activeItem === index ? "active" : ""
                }`}
                onClick={() => setActiveItem(index)}
                aria-pressed={activeItem === index}
              >
                <span className="ds-audience-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="ds-audience-name">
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
