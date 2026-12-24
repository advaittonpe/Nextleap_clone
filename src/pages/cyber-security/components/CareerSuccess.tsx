
import {
  Mic,
  PenLine,
  Sparkles,
  ArrowUpRight,
  Info,
} from "lucide-react";

import "./CareerSuccess.css";
import { getContactPath } from "../../../utils/contactPath";

const careerRoles = [
  "SOC Analyst",
  "Cyber Security Analyst",
  "Information Security Analyst",
  "Security Operations Engineer",
  "Ethical Hacker",
  "Security Consultant",
];

const salaryLevels = [
  {
    level: "Entry Level",
    salary: "£30,000 – £42,000",
  },
  {
    level: "Mid Level",
    salary: "£50,000 – £70,000",
  },
  {
    level: "Senior Level",
    salary: "£80,000+",
  },
];

export default function CareerSuccess() {
  return (
    <section className="cyber-career">
      <div className="cyber-career-container">

        <div className="cyber-career-heading">
          <span className="cyber-career-label">
            CAREER SUCCESS
          </span>

          <h2>
            Expert Guidance for Your Cyber Security
            <br />
            Career
          </h2>
        </div>

        <div className="cyber-career-grid">

          {/* Expert Guidance Card */}
          <article className="cyber-career-mentorship">

            <h3 className="cyber-career-mentorship-intro">
              Learn from experienced cyber security
              professionals and prepare for a rewarding
              career protecting today's digital world.
            </h3>

            <div className="cyber-career-divider" />

            <div className="cyber-career-support">
              <div className="cyber-career-support-icon">
                <Mic size={25} />
              </div>

              <div>
                <h4>Expert Mentorship</h4>
                <p>
                  Receive one-to-one guidance, assignment reviews,
                  live mentoring sessions, and practical support
                  from experienced cyber security professionals
                  throughout your learning journey.
                </p>
              </div>
            </div>

            <div className="cyber-career-support">
              <div className="cyber-career-support-icon">
                <PenLine size={25} />
              </div>

              <div>
                <h4>Career Preparation</h4>
                <p>
                  Strengthen your employability with CV and
                  LinkedIn optimisation, mock interviews, career
                  coaching, and practical portfolio guidance
                  for cyber security roles.
                </p>
              </div>
            </div>

          </article>

          {/* Career Opportunities Card */}
          <article className="cyber-career-opportunities">

            <div className="cyber-career-decoration career-planet">
              <div className="career-planet-shape" />
              <Sparkles className="career-planet-sparkle" size={27} />
            </div>

            <h3>
              Career Opportunities After Completing the Programme
            </h3>

            <ul className="cyber-career-role-list">
              {careerRoles.map((role) => (
                <li key={role}>
                  <span>✦</span>
                  {role}
                </li>
              ))}
            </ul>

            <a href={getContactPath()} className="cyber-career-explore">
              EXPLORE CAREER PATHS
              <ArrowUpRight size={17} />
              <Info size={15} />
            </a>

          </article>

          {/* Salary Card */}
          <article className="cyber-career-salary">

            <div className="cyber-career-decoration salary-orb">
              <div className="salary-orb-inner" />
            </div>

            <h3>Data Scientist Salaries in the UK</h3>

            <ul className="cyber-career-salary-list">
              {salaryLevels.map((item) => (
                <li key={item.level}>
                  <span>✦</span>
                  <div>
                    {item.level}: {item.salary}
                  </div>
                </li>
              ))}
            </ul>

            <p className="cyber-career-salary-note">
              Salary ranges vary depending on experience,
              location, employer, and industry sector.
            </p>

            <div className="cyber-career-potential">
              <h4>£80K+</h4>
              <p>Senior Career Potential</p>
            </div>

          </article>

        </div>
      </div>
    </section>
  );
}
