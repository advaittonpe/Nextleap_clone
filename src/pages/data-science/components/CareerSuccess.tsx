
import {
  Mic,
  Pencil,
  Sparkles,
  ArrowUpRight,
  Orbit,
} from "lucide-react";

import "./CareerSuccess.css";
import { getContactPath } from "../../../utils/contactPath";

const careerPaths = [
  "Data Scientist",
  "Machine Learning Engineer",
  "AI Engineer",
  "Data Analyst",
  "Business Intelligence Analyst",
  "AI Research Associate",
];

const salaryLevels = [
  "Entry Level: £40,000 – £55,000",
  "Mid Level: £65,000 – £90,000",
  "Senior Level: £95,000+",
];

export default function CareerSuccess() {
  return (
    <section className="ds-career-section">
      <div className="ds-career-container">

        {/* SECTION HEADING */}
        <div className="ds-career-heading">
          <span className="ds-career-label">CAREER SUCCESS</span>

          <h2>
            Expert Mentorship & Career Support for
            <br />
            Future Data Scientists
          </h2>
        </div>

        {/* CAREER CARDS */}
        <div className="ds-career-grid">

          {/* CARD 1: MENTORSHIP */}
          <article className="ds-career-mentorship-card">
            <div className="ds-career-mentorship-background" />

            <div className="ds-career-mentorship-content">
              <h3>
                Learn from industry experts, build real AI projects, and
                prepare for a successful career in Data Science.
              </h3>

              <div className="ds-career-divider" />

              <div className="ds-career-support-item">
                <div className="ds-career-support-icon">
                  <Mic size={25} />
                  <Sparkles className="ds-career-icon-sparkle" size={12} />
                </div>

                <div>
                  <h4>Expert Mentorship</h4>
                  <p>
                    Receive live mentoring sessions, one-to-one guidance,
                    assignment reviews, project feedback, and continuous
                    support from experienced Data Science and AI
                    professionals.
                  </p>
                </div>
              </div>

              <div className="ds-career-support-item">
                <div className="ds-career-support-icon">
                  <Pencil size={25} />
                  <Sparkles className="ds-career-icon-sparkle" size={12} />
                </div>

                <div>
                  <h4>Career Coaching</h4>
                  <p>
                    Build an impressive portfolio, optimise your CV and
                    LinkedIn profile, prepare for technical interviews,
                    and receive personalised career guidance.
                  </p>
                </div>
              </div>
            </div>
          </article>

          {/* CARD 2: CAREER OPPORTUNITIES */}
          <article className="ds-career-opportunities-card">
            <div className="ds-career-planet">
              <Orbit size={62} strokeWidth={1.2} />
              <Sparkles size={22} className="ds-career-planet-sparkle" />
            </div>

            <h3>
              Career Opportunities After Completing the Programme
            </h3>

            <ul className="ds-career-path-list">
              {careerPaths.map((career) => (
                <li key={career}>
                  <Sparkles size={14} />
                  <span>{career}</span>
                </li>
              ))}
            </ul>

            <a href={getContactPath()} className="ds-career-explore-link">
              EXPLORE CAREER PATHS
              <ArrowUpRight size={15} />
            </a>
          </article>

          {/* CARD 3: SALARY */}
          <article className="ds-career-salary-card">
            <div className="ds-career-salary-planet">
              <div className="ds-career-sphere" />
            </div>

            <h3>Data Scientist Salaries in the UK</h3>

            <ul className="ds-career-salary-list">
              {salaryLevels.map((salary) => (
                <li key={salary}>
                  <Sparkles size={14} />
                  <span>{salary}</span>
                </li>
              ))}
            </ul>

            <p className="ds-career-salary-note">
              Salary ranges vary depending on experience, location,
              employer, and industry sector.
            </p>

            <div className="ds-career-salary-highlight">
              <strong>£95K+</strong>
              <span>Senior Career Potential</span>
            </div>
          </article>

        </div>
      </div>
    </section>
  );
}
