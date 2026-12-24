
import "./CareerSupport.css";
import { getContactPath } from "../../../utils/contactPath";

const careers = [
  "Data Analyst",
  "Business Analyst",
  "Reporting Analyst",
  "Business Intelligence Analyst",
  "Data Visualisation Analyst",
  "Junior Data Consultant",
];

const salaries = [
  "Entry Level: £28,000 – £38,000",
  "Mid Level: £40,000 – £60,000",
  "Senior Level: £65,000+",
];

export default function CareerSupport() {
  return (
    <section className="career-support">
      <div className="career-support-inner">

        {/* Heading */}
        <header className="career-support-heading">
          <span className="career-support-label">
            CAREER SUCCESS
          </span>

          <h2>
            Expert Mentorship & Career Support
            <br />
            Every Step of the Way
          </h2>
        </header>

        {/* Cards */}
        <div className="career-support-grid">

          {/* Mentorship card */}
          <article className="career-mentorship-card">
            <h3 className="career-mentorship-intro">
              Learn from experienced mentors and prepare for a
              successful career in Data Analytics.
            </h3>

            <div className="career-mentorship-divider" />

            <div className="career-mentorship-item">
              <div className="career-round-icon">
                <span>◉</span>
              </div>

              <div>
                <h4>Personalised Mentorship</h4>
                <p>
                  Get one-to-one guidance, assignment feedback,
                  live doubt-clearing sessions, and continuous
                  support from experienced industry mentors.
                </p>
              </div>
            </div>

            <div className="career-mentorship-item">
              <div className="career-round-icon">
                <span>✎</span>
              </div>

              <div>
                <h4>Career Preparation</h4>
                <p>
                  Build a job-ready CV, optimise your LinkedIn
                  profile, prepare for interviews, and receive
                  dedicated career coaching.
                </p>
              </div>
            </div>
          </article>

          {/* Career opportunities card */}
          <article className="career-opportunities-card">
            <div className="career-card-icon career-planet-icon">
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="47" cy="48" r="29" fill="#287de8" />
                <ellipse
                  cx="47"
                  cy="51"
                  rx="42"
                  ry="12"
                  fill="#8d80ed"
                  transform="rotate(-12 47 51)"
                  opacity=".8"
                />
                <path
                  d="M80 9l4 9 9 4-9 4-4 9-4-9-9-4 9-4z"
                  fill="#7166e8"
                />
              </svg>
            </div>

            <h3>Career Opportunities After Completing the Programme</h3>

            <ul className="career-list">
              {careers.map((career) => (
                <li key={career}>
                  <span className="career-star">✦</span>
                  {career}
                </li>
              ))}
            </ul>

            <a href={getContactPath()} className="career-explore-link">
              EXPLORE CAREER PATHS <span>ⓘ</span>
            </a>
          </article>

          {/* Salary card */}
          <article className="career-salary-card">
            <div className="career-card-icon career-salary-icon">
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <defs>
                  <linearGradient id="salaryGradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#0879d5" />
                    <stop offset="50%" stopColor="#00b5e9" />
                    <stop offset="100%" stopColor="#ff8b24" />
                  </linearGradient>
                </defs>
                <path
                  d="M50 5 C76 10 94 28 91 53 C88 78 66 96 42 91 C17 86 4 66 9 42 C14 17 31 4 50 5Z"
                  fill="url(#salaryGradient)"
                />
                <path
                  d="M16 38 C30 14 59 10 82 25 M12 51 C34 24 65 23 89 39 M17 67 C40 40 69 42 85 54 M31 85 C49 63 69 62 78 70"
                  fill="none"
                  stroke="white"
                  strokeWidth="3"
                  opacity=".45"
                />
              </svg>
            </div>

            <h3>Data Analyst Salaries in the UK</h3>

            <ul className="career-list salary-list">
              {salaries.map((salary) => (
                <li key={salary}>
                  <span className="career-star">✦</span>
                  {salary}
                </li>
              ))}
            </ul>

            <p className="salary-note">
              Salary ranges vary depending on experience,
              location, employer, and industry sector.
            </p>

            <div className="salary-highlight">
              <strong>£65K+</strong>
              <span>Senior Career Potential</span>
            </div>
          </article>

        </div>
      </div>
    </section>
  );
}
