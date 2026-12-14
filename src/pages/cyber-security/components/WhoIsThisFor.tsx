
import { useState } from "react";
import "./WhoIsThisFor.css";

const audiences = [
  "Students & Graduates",
  "Career Changers",
  "IT Professionals Looking to Specialise",
  "Network Administrators",
  "Tech Enthusiasts",
  "Anyone Looking to Learn Cyber Security",
];

export default function WhoIsThisFor() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="cyber-who-section">
      <div className="cyber-who-container">

        {/* Left image */}
        <div className="cyber-who-image">
          <img
            src="/images/cyber-security-audience.webp"
            alt="Cyber security professional"
          />
        </div>

        {/* Right content */}
        <div className="cyber-who-content">

          <span className="cyber-who-label">
            WHO IS THIS PROGRAMME FOR?
          </span>

          <h2>
            Is This Cyber Security
            <br />
            Programme Right for You?
          </h2>

          <p className="cyber-who-description">
            Our Online Cyber Security Course is designed for learners
            from all backgrounds who want to build practical security
            skills, protect digital systems, and prepare for rewarding
            careers in cyber security.
          </p>

          <div className="cyber-who-list">
            {audiences.map((audience, index) => (
              <button
                type="button"
                key={audience}
                className={`cyber-who-item ${
                  activeIndex === index ? "active" : ""
                }`}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                aria-pressed={activeIndex === index}
              >
                <span className="cyber-who-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="cyber-who-title">
                  {audience}
                </span>

                <span className="cyber-who-arrow">→</span>
              </button>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
