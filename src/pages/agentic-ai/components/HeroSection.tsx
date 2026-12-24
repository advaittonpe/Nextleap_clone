
import "./HeroSection.css";
import { getContactPath } from "../../../utils/contactPath";

export default function HeroSection() {
  const contactPath = getContactPath();
  return (
    <section className="agentic-hero">
      <div className="agentic-hero-bg">
        <div className="agentic-hero-container">
          <div className="agentic-hero-top">
            <h1>
              Online Agentic AI
              <br />
              Course: Build, Evaluate
              <br />
              &amp; Deploy AI Agents
            </h1>

            <div className="agentic-hero-content">
              <p>
                Go from AI fundamentals to designing, building and
                deploying agentic AI systems. Learn LangChain, RAG,
                LangGraph and multi-agent orchestration through
                hands-on labs, real projects and expert mentorship.
              </p>

              <div className="agentic-hero-buttons">
                <a href={contactPath} className="agentic-btn agentic-btn-light">
                  Enrol Now <span>→</span>
                </a>

                <a href="#curriculum" className="agentic-btn agentic-btn-blue">
                  Download Curriculum
                </a>

                <a href={contactPath} className="agentic-btn agentic-btn-light agentic-btn-call">
                  Book a Strategy Call
                </a>
              </div>
            </div>
          </div>

          <div className="agentic-hero-bottom">
            <div className="agentic-highlights">
              <h2>Course Highlights</h2>
              <ul>
                <li>✓ 28 Live Weekend Sessions</li>
                <li>✓ 3 Portfolio Projects</li>
                <li>✓ Expert Mentorship</li>
                <li>✓ Career Support</li>
              </ul>
            </div>

            <div className="agentic-hero-image">
              <img
                src="/images/agentic-ai-hero.webp"
                alt="Agentic AI humanoid robot"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
