
import { useState } from "react";
import "./WhoIsThisFor.css";

const audience = [
  "Software Developers Moving into AI",
  "Data Analysts & Data Scientists",
  "Students & Graduates with Python Basics",
  "Career Changers Learning to Code",
  "Tech Leads & Founders Building AI Products",
];

const prerequisites = [
  "Basic Python: variables, loops, functions, dictionaries and classes",
  "Familiarity with REST APIs and JSON",
  "Comfort running Python scripts and installing packages with pip",
];

export default function WhoIsThisFor() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="agentic-audience">
      <div className="agentic-audience-container">

        {/* LEFT IMAGE */}
        <div className="agentic-audience-image">
          <img
            src="/images/agentic-ai-audience.webp"
            alt="AI humanoid robot"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div className="agentic-audience-content">

          <div className="agentic-audience-label">
            WHO IS THIS PROGRAMME FOR?
          </div>

          <h2>Is This Programme Right for You?</h2>

          <p className="agentic-audience-intro">
            This course suits learners who can write basic Python and
            want to move into building real AI agents. No prior AI or
            Machine Learning experience is needed.
          </p>

          {/* AUDIENCE LIST */}
          <div className="agentic-audience-list">
            {audience.map((item, index) => (
              <button
                type="button"
                key={item}
                className={`agentic-audience-item ${
                  activeIndex === index ? "active" : ""
                }`}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                aria-pressed={activeIndex === index}
              >
                <span className="agentic-audience-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="agentic-audience-title">
                  {item}
                </span>
              </button>
            ))}
          </div>

          {/* PREREQUISITES */}
          <div className="agentic-audience-prerequisites">
            <h3>Prerequisites</h3>

            <ul>
              {prerequisites.map((item) => (
                <li key={item}>
                  <span className="agentic-prerequisite-bullet">
                    ◆
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
