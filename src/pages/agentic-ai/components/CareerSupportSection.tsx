
import {
  MessageCircle,
  Pencil,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import "./CareerSupportSection.css";
import { getContactPath } from "../../../utils/contactPath";

const careerPaths = [
  "Agentic AI Engineer",
  "AI Agent Developer",
  "LLM Application Engineer",
  "RAG / Applied AI Engineer",
  "AI Automation Specialist",
  "Junior AI Consultant",
];

const salaryLevels = [
  "Entry Level: £45,000 – £60,000",
  "Mid Level: £70,000 – £100,000",
  "Senior Level: £110,000+",
];

export default function CareerSupportSection() {
  return (
    <section className="agentic-career">
      <div className="agentic-career-container">

        <div className="agentic-career-heading">
          <span className="agentic-career-label">CAREER SUCCESS</span>
          <h2>
            Expert Mentorship &amp; Career Support
            <br />
            Every Step of the Way
          </h2>
        </div>

        <div className="agentic-career-grid">

          {/* LEFT CARD */}
          <article className="agentic-career-mentorship">
            <div className="agentic-career-texture" />

            <h3>
              Learn from experienced mentors and prepare for a career
              building AI agents.
            </h3>

            <div className="agentic-career-divider" />

            <div className="agentic-career-support-item">
              <div className="agentic-career-support-icon">
                <MessageCircle size={25} />
                <Sparkles size={12} />
              </div>

              <div>
                <h4>Personalised Mentorship</h4>
                <p>
                  Get assignment feedback, live doubt-clearing and
                  continuous support from experienced industry mentors.
                </p>
              </div>
            </div>

            <div className="agentic-career-support-item">
              <div className="agentic-career-support-icon">
                <Pencil size={25} />
              </div>

              <div>
                <h4>Career Preparation</h4>
                <p>
                  Build a job-ready CV, optimise your LinkedIn profile,
                  prepare for interviews and receive career coaching.
                </p>
              </div>
            </div>
          </article>

          {/* MIDDLE CARD */}
          <article className="agentic-career-card agentic-career-paths">
            <div className="agentic-career-planet">
              <span />
            </div>

            <h3>Career Opportunities After Completing the Programme</h3>

            <ul>
              {careerPaths.map((path) => (
                <li key={path}>
                  <span className="agentic-career-star">✦</span>
                  {path}
                </li>
              ))}
            </ul>

            <a href={getContactPath()} className="agentic-career-link">
              EXPLORE CAREER PATHS
              <ArrowUpRight size={17} />
            </a>
          </article>

          {/* RIGHT CARD */}
          <article className="agentic-career-card agentic-career-salary">
            <div className="agentic-career-sphere">
              <img
                src="/images/sphere.webp"
                alt="Blue and orange 3D sphere"
              />
            </div>

            <h3>Agentic AI Engineer Salaries in the UK</h3>

            <ul>
              {salaryLevels.map((level) => (
                <li key={level}>
                  <span className="agentic-career-star">✦</span>
                  {level}
                </li>
              ))}
            </ul>

            <p className="agentic-career-salary-note">
              Salary ranges vary depending on experience, location,
              employer, and industry sector.
            </p>

            <div className="agentic-career-potential">
              <strong>£110K+</strong>
              <span>Senior Career Potential</span>
            </div>
          </article>

        </div>
      </div>
    </section>
  );
}
