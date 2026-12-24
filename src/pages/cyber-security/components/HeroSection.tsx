
import "./HeroSection.css";
import { getContactPath } from "../../../utils/contactPath";

export default function HeroSection() {
  const contactPath = getContactPath();
  return (
    <section className="cyber-hero">
      <div className="cyber-hero-background">
        <div className="cyber-hero-container">

          {/* Top content */}
          <div className="cyber-hero-top">
            <div className="cyber-hero-heading">
              <h1>
                Online Cyber Security
                <br />
                Course to Protect the
                <br />
                Digital World
              </h1>
            </div>

            <div className="cyber-hero-content">
              <p>
                Build in-demand cyber security skills through our Online
                Cyber Security Course. Learn ethical hacking, threat
                detection, security operations, and digital defence while
                earning a recognised Cyber Security Certification for
                today's fast-growing security industry.
              </p>

              <div className="cyber-hero-buttons">
                <a href={contactPath} className="cyber-btn">
                  Enrol Now <span>→</span>
                </a>

                <a href="#curriculum" className="cyber-btn">
                  Download Curriculum
                </a>

                <a href={contactPath} className="cyber-btn">
                  Book a Strategy Call
                </a>
              </div>
            </div>
          </div>

          {/* Bottom content */}
          <div className="cyber-hero-bottom">

            <div className="cyber-highlights">
              <h2>Course Highlights</h2>

              <ul>
                <li>✓ Hands-on Cyber Labs</li>
                <li>✓ Industry Certification</li>
                <li>✓ Expert Mentorship</li>
                <li>✓ Career Support</li>
              </ul>
            </div>

            <div className="cyber-hero-image">
              <img
                src="/images/cyber-security-banner.webp"
                alt="Cyber security digital shield and protection"
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
