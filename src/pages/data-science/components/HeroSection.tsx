
import "./HeroSection.css";
import { getContactPath } from "../../../utils/contactPath";

export default function HeroSection() {
  const contactPath = getContactPath();
  return (
    <section className="ds-hero">
      <div className="ds-hero-top">
        <h1>
          Online Data Science
          <br />
          Course to Build In-
          <br />
          Demand AI Skills
        </h1>

        <div className="ds-hero-intro">
          <p>
            Master data science, machine learning, and artificial
            intelligence through our Online Data Science Course.
            Learn from industry experts, work on real-world projects,
            earn a recognised Data Science Certification, and prepare
            for high-growth careers in AI and analytics.
          </p>

          <div className="ds-hero-buttons">
            <a href={contactPath} className="ds-button ds-button-light">
              Enrol Now <span>→</span>
            </a>

            <a href="#curriculum" className="ds-button ds-button-blue">
              Download Curriculum
            </a>

            <a href={contactPath} className="ds-button ds-button-light">
              Book a Strategy Call
            </a>
          </div>
        </div>
      </div>

      <div className="ds-hero-visuals">
        <div className="ds-highlights">
          <h2>Course Highlights</h2>

          <ul>
            <li>✓ Machine Learning Projects</li>
            <li>✓ Industry-Recognised Certification</li>
            <li>✓ Expert AI Mentorship</li>
            <li>✓ Career &amp; Placement Support</li>
          </ul>
        </div>

        <div className="ds-hero-image">
          <img
            src="/images/data-science-hero.webp"
            alt="Data Science and Machine Learning"
          />
        </div>
      </div>
    </section>
  );
}
