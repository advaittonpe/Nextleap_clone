
import "./HeroSection.css";
import { getContactPath } from "../../../utils/contactPath";

export default function HeroSection() {
  const contactPath = getContactPath();
  return (
    <section className="scl-hero">
      <div className="scl-hero-background">
        <div className="scl-hero-container">

          <div className="scl-hero-top">
            <h1>
              Online Supply Chain &amp;
              <br />
              Logistics Course: Plan,
              <br />
              Move &amp; Optimise
            </h1>

            <div className="scl-hero-content">
              <p>
                Learn how goods flow from supplier to customer, and how to
                improve that flow with data. Cover procurement, demand
                planning, inventory, warehousing, transport, risk and cost,
                with analytics in every session.
              </p>

              <div className="scl-hero-buttons">
                <a href={contactPath} className="scl-btn scl-btn-light">
                  Enrol Now <span>→</span>
                </a>

                <a href="#curriculum" className="scl-btn scl-btn-blue">
                  Download Curriculum
                </a>

                <a href={contactPath} className="scl-btn scl-btn-light">
                  Book a Strategy Call
                </a>
              </div>
            </div>
          </div>

          <div className="scl-hero-bottom">
            <div className="scl-hero-highlights">
              <h2>Course Highlights</h2>
              <ul>
                <li>✓ 14 Modules, 28 Weekend Sessions</li>
                <li>✓ Analytics in Every Session</li>
                <li>✓ Group Capstone Project</li>
                <li>✓ Career Support</li>
              </ul>
            </div>

            <div className="scl-hero-image">
              <img
                src="/images/supply-chain-hero.webp"
                alt="Supply chain logistics network"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
