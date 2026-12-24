
import {
  Mic,
  PenLine,
  ArrowUpRight,
} from "lucide-react";

import "./CareerSupportSection.css";
import { getContactPath } from "../../../utils/contactPath";

export default function CareerSupportSection() {
  const careerRoles = [
    "Supply Chain Analyst",
    "Logistics Coordinator / Manager",
    "Procurement & Sourcing Analyst",
    "Demand Planner",
    "Inventory & Warehouse Manager",
    "Junior Supply Chain Consultant",
  ];

  return (
    <section className="sc-career">
      <div className="sc-career-container">

        {/* Section Heading */}
        <div className="sc-career-heading">
          <span className="sc-career-label">
            CAREER SUCCESS
          </span>

          <h2>
            Expert Mentorship & Career Support
            <br />
            Every Step of the Way
          </h2>
        </div>

        {/* Cards */}
        <div className="sc-career-grid">

          {/* Mentorship Card */}
          <div className="sc-career-mentor-card">
            <h3>
              Learn from experienced mentors and prepare for a career in
              supply chain and logistics.
            </h3>

            <div className="sc-career-line" />

            <div className="sc-mentor-feature">
              <div className="sc-mentor-icon">
                <Mic size={25} strokeWidth={1.6} />
              </div>

              <div>
                <h4>Personalised Mentorship</h4>
                <p>
                  Get feedback, live doubt-clearing and continuous
                  support from experienced mentors.
                </p>
              </div>
            </div>

            <div className="sc-mentor-feature">
              <div className="sc-mentor-icon">
                <PenLine size={25} strokeWidth={1.6} />
              </div>

              <div>
                <h4>Career Preparation</h4>
                <p>
                  Build a job-ready CV, optimise your LinkedIn profile,
                  prepare for interviews and explore certification pathways.
                </p>
              </div>
            </div>
          </div>

          {/* Career Opportunities */}
          <div className="sc-career-info-card sc-career-paths">
            <div className="sc-career-orb sc-career-planet">
              <span />
            </div>

            <h3>
              Career Opportunities After Completing the Programme
            </h3>

            <ul>
              {careerRoles.map((role) => (
                <li key={role}>
                  <span className="sc-career-star">✦</span>
                  {role}
                </li>
              ))}
            </ul>

            <a href={getContactPath()} className="sc-career-link">
              EXPLORE CAREER PATHS
              <ArrowUpRight size={16} />
            </a>
          </div>

          {/* Salary Card */}
          <div className="sc-career-info-card sc-career-salary">
            <div className="sc-career-orb sc-career-sphere">
              <span />
            </div>

            <h3>Supply Chain Salaries in the UK</h3>

            <ul>
              <li>
                <span className="sc-career-star">✦</span>
                Entry Level: £26,000 – £36,000
              </li>
              <li>
                <span className="sc-career-star">✦</span>
                Mid Level: £40,000 – £60,000
              </li>
              <li>
                <span className="sc-career-star">✦</span>
                Senior Level: £70,000+
              </li>
            </ul>

            <p className="sc-career-salary-note">
              Salary ranges vary depending on experience, location,
              employer, and industry sector.
            </p>

            <div className="sc-career-potential">
              <strong>£70K+</strong>
              <span>Senior Career Potential</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
