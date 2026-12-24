
import { useState } from "react";
import "./CurriculumSection.css";
import { getContactPath } from "../../../utils/contactPath";

const modules = [
  {
    title: "Module 01: Foundations of Investment Banking",
    sessions: "Sessions 1–3",
    description:
      "Understand how investment banks make money, the deals they execute, and the rules they operate under.",
    topics: [
      "IB business model, history and key global and Indian players",
      "Divisions, deal types, transaction lifecycle and revenue model",
      "Regulatory framework: SEBI, RBI/FEMA, US and global regulations, Basel III",
    ],
  },
  {
    title: "Module 02: Financial Statement Analysis",
    sessions: "Sessions 4–6",
    description:
      "Read the P&L, balance sheet and cash flow statement the way a banker does.",
    topics: [
      "Income statement and EBITDA normalisation",
      "Balance sheet analysis and net debt",
      "Cash flow analysis, financial ratios and DuPont",
      "Deliverables: P&L template, balance sheet template, ratio workbook",
    ],
  },
  {
    title: "Module 03: Business Valuation: Core Methodologies",
    sessions: "Sessions 7–10",
    description:
      "Build the three core valuation models from scratch and combine them into a football field chart.",
    topics: [
      "Valuation fundamentals and DCF projections",
      "WACC, terminal value and the football field chart",
      "Comparable company analysis (trading comps)",
      "Precedent transactions and sum-of-the-parts (SOTP)",
    ],
  },
  {
    title: "Advanced Modules: Modelling, M&A, LBO & Capital Markets",
    sessions: "Sessions 11–28",
    description:
      "The second half of the course builds on the valuation toolkit to cover the full deal lifecycle.",
    topics: [
      "Integrated 3-Statement Modelling: Build a fully linked income statement, balance sheet and cash flow model with scenario analysis.",
      "M&A Deal Structuring: Deal structuring, due diligence, accretion/dilution analysis and post-merger integration.",
      "Leveraged Buyouts (LBO): Build and interpret an LBO model and calculate IRR and MOIC.",
      "Capital Markets & Credit: IPO, QIP and bond issuance, plus credit analysis as an IB professional.",
      "Sector Applications: Apply valuation tools to real scenarios in Tech, BFSI, Infrastructure and Pharma.",
      "Pitchbooks, Deal Simulation & Interview Prep: Create a professional pitchbook, run a live deal simulation and prepare for IB technical interviews.",
    ],
  },
];

export default function CurriculumSection() {
  const [activeModule, setActiveModule] = useState<number | null>(0);

  return (
    <section className="ib-curriculum-section" id="curriculum">
      <div className="ib-curriculum-container">
        <div className="ib-curriculum-header">
          <span className="ib-curriculum-label">
            CURRICULUM OVERVIEW
          </span>

          <h2>
            From Deal Basics to a Live Deal
            <br />
            Simulation
          </h2>
        </div>

        <div className="ib-curriculum-list">
          {modules.map((module, index) => {
            const isActive = activeModule === index;

            return (
              <article
                className={`ib-curriculum-item ${
                  isActive ? "active" : ""
                }`}
                key={module.title}
              >
                <button
                  type="button"
                  className="ib-curriculum-trigger"
                  onClick={() =>
                    setActiveModule(isActive ? null : index)
                  }
                  aria-expanded={isActive}
                >
                  <span className="ib-curriculum-module-title">
                    {module.title}
                    <span className="ib-curriculum-sessions">
                      {" "}({module.sessions})
                    </span>
                  </span>

                  <span className="ib-curriculum-icon">
                    {isActive ? "−" : "+"}
                  </span>
                </button>

                <div
                  className={`ib-curriculum-panel ${
                    isActive ? "expanded" : ""
                  }`}
                  aria-hidden={!isActive}
                >
                  <div className="ib-curriculum-panel-inner">
                    <p className="ib-curriculum-description">
                      {module.description}
                    </p>

                    <ul>
                      {module.topics.map((topic) => (
                        <li key={topic}>{topic}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="ib-curriculum-download">
          <a href={getContactPath()}>
            Download Full Curriculum <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
