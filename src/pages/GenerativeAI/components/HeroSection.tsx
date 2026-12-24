
import "./HeroSection.css";
import { getContactPath } from "../../../utils/contactPath";

const highlights = [
  "Hands-On AI Projects",
  "Prompt Engineering & LLMs",
  "Expert AI Mentorship",
  "Career Support & Certification",
];

export default function HeroSection() {
  const contactPath = getContactPath();
  return (
    <section className="genai-hero">
      <div className="genai-hero-background" />

      <div className="genai-hero-container">
        <div className="genai-hero-intro">
          <div className="genai-hero-heading">
            <h1>
              Online Generative AI
              <br />
              Course to Build Future-
              <br />
              Ready AI Skills
            </h1>
          </div>

          <div className="genai-hero-content">
            <p>
              Master today's most powerful AI technologies through our Online
              Generative AI Course. Learn Prompt Engineering, Large Language
              Models (LLMs), AI automation, and industry-leading AI tools
              while earning an industry-recognised AI Certification.
            </p>

            <div className="genai-hero-buttons">
              <a href={contactPath} className="genai-hero-button">
                Enrol Now <span>→</span>
              </a>

              <a href="#curriculum" className="genai-hero-button">
                Download Curriculum
              </a>

              <a href={contactPath} className="genai-hero-button">
                Book a Strategy Call
              </a>
            </div>
          </div>
        </div>

        <div className="genai-hero-showcase">
          <div className="genai-hero-highlights">
            <h2>Course Highlights</h2>

            <ul>
              {highlights.map((item) => (
                <li key={item}>
                  <span>✓</span> {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="genai-hero-image">
            <img
              src="/images/generative-ai-hero.webp"
              alt="Generative AI futuristic robot"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
