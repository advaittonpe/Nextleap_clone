
import { useState } from "react";
import "./WhoIsThisFor.css";

const audiences = [
  {
    number: "01",
    title: "Students & Graduates",
  },
  {
    number: "02",
    title: "Working Professionals Looking to Upskill",
  },
  {
    number: "03",
    title: "Career Changers",
  },
  {
    number: "04",
    title: "Entrepreneurs & Business Owners",
  },
  {
    number: "05",
    title: "Marketers & Content Creators",
  },
  {
    number: "06",
    title: "Developers & Anyone Wanting to Learn Generative AI",
  },
];

export default function WhoIsThisFor() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="genai-audience-section">
      <div className="genai-audience-container">

        <div className="genai-audience-image">
          <img
            src="/images/generative-ai-audience.webp"
            alt="Generative AI abstract digital portrait"
          />
        </div>

        <div className="genai-audience-content">
          <span className="genai-audience-label">
            WHO IS THIS PROGRAMME FOR?
          </span>

          <h2>Ready to Build Practical Generative AI Skills?</h2>

          <p className="genai-audience-description">
            Our Online Generative AI Course is designed for learners
            from every background who want to harness the power of AI
            for productivity, automation, content creation, software
            development, and business innovation.
          </p>

          <div className="genai-audience-list">
            {audiences.map((audience, index) => (
              <div
                key={audience.number}
                className={`genai-audience-item ${
                  activeIndex === index ? "active" : ""
                }`}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                tabIndex={0}
              >
                <span className="genai-audience-number">
                  {audience.number}
                </span>
                <span className="genai-audience-title">
                  {audience.title}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
