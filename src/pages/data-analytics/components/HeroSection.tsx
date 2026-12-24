
import "./HeroSection.css";
import { getContactPath } from "../../../utils/contactPath";

export default function HeroSection() {
  const contactPath = getContactPath();
  return (
    <section className="da-hero">
      <div className="da-hero-top">
        <h1>
          Online Data Analytics
          <br />
          Course to Build Real
          <br />
          World Skills
        </h1>

        <div className="da-hero-intro">
          <p>
            Master in-demand analytical skills through our Online Data
            Analytics Course. Learn from industry experts, work on
            real-world projects, earn a recognised Data Analytics
            Certification, and prepare for a successful career in data.
          </p>

          <div className="da-hero-buttons">
            <a href={contactPath} className="da-button da-button-light">
              Enrol Now <span>→</span>
            </a>

            <a href="#curriculum" className="da-button da-button-blue">
              Download Curriculum
            </a>

            <a href={contactPath} className="da-button da-button-light">
              Book a Strategy Call
            </a>
          </div>
        </div>
      </div>

      <div className="da-hero-visuals">
        <div className="da-highlights">
          <h2>Course Highlights</h2>

          <ul>
            <li>✓ Real-World Projects</li>
            <li>✓ Industry Certification</li>
            <li>✓ Expert Mentorship</li>
            <li>✓ Career Support</li>
          </ul>
        </div>

        <div className="da-hero-image">
          <img
            src="/images/data-analytics-hero.webp"
            alt="Data analytics and digital technology"
          />
        </div>
      </div>
    </section>
  );
}
