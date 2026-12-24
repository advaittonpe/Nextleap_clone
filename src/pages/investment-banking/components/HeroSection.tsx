
import "./HeroSection.css";
import { getContactPath } from "../../../utils/contactPath";

export default function HeroSection() {
  const contactPath = getContactPath();
  return (
    <section className="ib-hero">
      <div className="ib-hero-background">
        <div className="ib-hero-container">

          <div className="ib-hero-top">
            <h1>
              Online Investment
              <br />
              Banking Course:
              <br />
              Valuation, Modelling &
              <br />
              Deals
            </h1>

            <div className="ib-hero-content">
              <p>
                Learn how investment banks work and build the models
                bankers use every day. Build DCF, comps, 3-statement
                and LBO models on live market data, and finish with
                a live deal simulation.
              </p>

              <div className="ib-hero-buttons">
                <a href={contactPath} className="ib-btn ib-btn-light">
                  Enrol Now <span>→</span>
                </a>

                <a href="#curriculum" className="ib-btn ib-btn-blue">
                  Download Curriculum
                </a>

                <a href={contactPath} className="ib-btn ib-btn-light">
                  Book a Strategy Call
                </a>
              </div>
            </div>
          </div>

          <div className="ib-hero-bottom">
            <div className="ib-hero-highlights">
              <h2>Course Highlights</h2>
              <ul>
                <li>✓ 28 Weekend Sessions</li>
                <li>✓ Live Modelling on Market Data</li>
                <li>✓ Capstone Deal Simulation</li>
                <li>✓ Career Support</li>
              </ul>
            </div>

            <div className="ib-hero-image">
              <img
                src="/images/investment-banking-hero.webp"
                alt="Investment banking financial market analysis"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
