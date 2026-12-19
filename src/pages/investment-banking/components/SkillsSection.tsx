
import "./SkillsSection.css";

const skills = [
  {
    number: "01",
    title: "Financial Analysis",
    description:
      "Read and analyse the P&L, balance sheet and cash flow statement the way a banker does, using EBITDA, net debt and ratio analysis.",
  },
  {
    number: "02",
    title: "Valuation & Financial Modelling",
    description:
      "Build DCF, trading comps and precedent transaction models, an integrated 3-statement model with scenarios, and an LBO with IRR and MOIC.",
  },
  {
    number: "03",
    title: "Deals, Markets & Pitching",
    description:
      "Understand M&A structuring and due diligence, IPO, QIP and bond issuance, then build a pitchbook and prepare for technical interviews.",
  },
];

export default function SkillsSection() {
  return (
    <section className="ib-skills-section">
      <div className="ib-skills-container">

        {/* SECTION HEADER */}
        <div className="ib-skills-header">
          <div className="ib-skills-heading">
            <span className="ib-skills-label">
              SKILLS YOU'LL LEARN
            </span>

            <h2>Build the Skills Banks Hire For</h2>
          </div>

          <p className="ib-skills-intro">
            Develop practical valuation, modelling and deal skills.
            Graduate able to analyse a company, value it, structure
            a transaction and present it.
          </p>
        </div>

        {/* TIMELINE */}
        <div className="ib-skills-timeline">
          <div className="ib-skills-timeline-line" />

          {skills.map((skill) => (
            <div className="ib-skills-timeline-marker" key={skill.number}>
              <span>{skill.number}</span>
            </div>
          ))}
        </div>

        {/* SKILL CONTENT */}
        <div className="ib-skills-grid">
          {skills.map((skill) => (
            <article className="ib-skill-card" key={skill.number}>
              <span className="ib-skill-card-number">
                {skill.number}
              </span>

              <h3>{skill.title}</h3>

              <p>{skill.description}</p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
