
import "./SkillsSection.css";

const skillAreas = [
  {
    number: "01",
    title: "Planning & Sourcing",
    description:
      "Forecast demand, run S&OP, set safety stock with EOQ and reorder points, and evaluate suppliers with scorecards and TCO.",
  },
  {
    number: "02",
    title: "Warehousing, Transport & Trade",
    description:
      "Design warehouses, pick transport modes and routes, manage 3PLs, and calculate landed cost for international trade.",
  },
  {
    number: "03",
    title: "Analytics, Risk & Finance",
    description:
      "Build KPI dashboards, assess risk and resilience, measure sustainability, and link decisions to working capital and cost-to-serve.",
  },
];

export default function SkillsSection() {
  return (
    <section className="scl-skills">
      <div className="scl-skills-container">

        <div className="scl-skills-header">
          <div className="scl-skills-heading">
            <span className="scl-skills-label">
              SKILLS YOU'LL LEARN
            </span>

            <h2>
              Build the Skills Supply Chain Employers Value
            </h2>
          </div>

          <p>
            Learn to plan, source, store and move goods efficiently,
            and to back every decision with data and a business case.
          </p>
        </div>

        <div className="scl-skills-timeline">
          <div className="scl-skills-line" />

          {skillAreas.map((skill) => (
            <div className="scl-skills-item" key={skill.number}>
              <div className="scl-skills-number">
                {skill.number}
              </div>

              <div className="scl-skills-item-content">
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
