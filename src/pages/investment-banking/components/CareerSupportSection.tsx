
import { Headset, WandSparkles } from "lucide-react";
import "./CareerSupportSection.css";
import { getContactPath } from "../../../utils/contactPath";

const careerRoles = [
  "Investment Banking Analyst",
  "M&A Analyst",
  "Equity Research Associate",
  "Corporate Finance Analyst",
  "Valuation Analyst",
  "Private Equity / Credit Analyst",
];

const salaryLevels = [
  "Entry Level: ₹8 – ₹14 LPA",
  "Mid Level: ₹18 – ₹30 LPA",
  "Senior Level: ₹40 LPA+",
];

export default function CareerSupportSection() {
  return (
    <section className="ib-career-section">
      <div className="ib-career-container">

        {/* SECTION HEADING */}
        <div className="ib-career-heading">
          <span className="ib-career-label">CAREER SUCCESS</span>

          <h2>
            Expert Mentorship &amp; Career Support
            <br />
            Every Step of the Way
          </h2>
        </div>

        {/* THREE CARDS */}
        <div className="ib-career-grid">

          {/* LEFT - MENTORSHIP CARD */}
          <article className="ib-career-mentorship-card">
            <div className="ib-career-mentorship-background" />

            <h3 className="ib-career-mentorship-intro">
              Learn from experienced mentors and prepare for a career in
              investment banking and corporate finance.
            </h3>

            <div className="ib-career-divider" />

            <div className="ib-career-support-item">
              <div className="ib-career-support-icon">
                <Headset size={25} strokeWidth={1.7} />
              </div>

              <div>
                <h4>Personalised Mentorship</h4>
                <p>
                  Get model feedback, case discussion and continuous
                  support from experienced mentors.
                </p>
              </div>
            </div>

            <div className="ib-career-support-item">
              <div className="ib-career-support-icon">
                <WandSparkles size={25} strokeWidth={1.7} />
              </div>

              <div>
                <h4>Interview Preparation</h4>
                <p>
                  Prepare for IB technical interviews, build a job-ready
                  CV and optimise your LinkedIn profile.
                </p>
              </div>
            </div>
          </article>

          {/* MIDDLE - CAREER OPPORTUNITIES */}
          <article className="ib-career-info-card">
            <div className="ib-career-planet ib-career-planet-blue">
              <span className="ib-career-planet-ring" />
              <span className="ib-career-planet-star">✦</span>
            </div>

            <h3>
              Career Opportunities
              <br />
              After Completing the
              <br />
              Programme
            </h3>

            <ul className="ib-career-role-list">
              {careerRoles.map((role) => (
                <li key={role}>
                  <span className="ib-career-star">✦</span>
                  {role}
                </li>
              ))}
            </ul>

            <a href={getContactPath()} className="ib-career-explore-link">
              EXPLORE CAREER PATHS <span>ⓘ</span>
            </a>
          </article>

          {/* RIGHT - SALARY CARD */}
          <article className="ib-career-info-card ib-career-salary-card">
            <div className="ib-career-sphere" />

            <h3>
              Investment Banking
              <br />
              Salaries in India
            </h3>

            <ul className="ib-career-salary-list">
              {salaryLevels.map((level) => (
                <li key={level}>
                  <span className="ib-career-star">✦</span>
                  {level}
                </li>
              ))}
            </ul>

            <p className="ib-career-salary-note">
              Salary ranges vary depending on experience, location,
              employer, and industry sector.
            </p>

            <div className="ib-career-salary-highlight">
              <strong>₹40 LPA+</strong>
              <span>Senior Career Potential</span>
            </div>
          </article>

        </div>
      </div>
    </section>
  );
}
