
import "./SkillsSection.css";

const skills = [
  {
    number: "01",
    title: "Data Analysis Fundamentals",
    description:
      "Learn data cleaning, preparation, SQL queries, Excel for data analysis, Python for Analytics, and problem-solving techniques used by modern organisations.",
  },
  {
    number: "02",
    title: "Visualisation & Business Intelligence",
    description:
      "Create impactful dashboards using Power BI and Tableau while mastering data visualisation, business intelligence, and effective data storytelling.",
  },
  {
    number: "03",
    title: "Business & Decision Making",
    description:
      "Apply analytical thinking to solve business problems, interpret trends, and transform raw data into meaningful insights that support informed decisions.",
  },
];

export default function SkillsSection() {
  return (
    <section className="skills-section">
      <div className="skills-container">
        <div className="skills-header">
          <div className="skills-heading">
            <span className="skills-label">SKILLS YOU'LL LEARN</span>
            <h2>Build the Skills Employers Value</h2>
          </div>

          <p className="skills-intro">
            Develop practical data analytics skills through hands-on
            learning, industry-standard tools, and real-world business
            scenarios. Graduate with the confidence to analyse data,
            create dashboards, and communicate actionable insights.
          </p>
        </div>

        <div className="skills-timeline">
          {skills.map((skill) => (
            <div className="skills-item" key={skill.number}>
              <div className="skills-number">{skill.number}</div>

              <div className="skills-item-content">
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
