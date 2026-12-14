
import "./SkillsSection.css";

const skills = [
  {
    number: "01",
    title: "Python & Data Analysis",
    description:
      "Learn Python programming, data analysis, statistical techniques, and data visualisation to transform raw data into meaningful business insights.",
  },
  {
    number: "02",
    title: "Machine Learning & AI",
    description:
      "Build predictive models using machine learning algorithms, feature engineering, model evaluation, and AI fundamentals to solve real-world problems.",
  },
  {
    number: "03",
    title: "Business Problem Solving",
    description:
      "Apply data science techniques to business scenarios, develop analytical thinking, and create intelligent solutions that drive better decisions and innovation.",
  },
];

export default function SkillsSection() {
  return (
    <section className="ds-skills-section">
      <div className="ds-skills-container">

        {/* SECTION HEADER */}

        <div className="ds-skills-header">
          <div className="ds-skills-heading">
            <span className="ds-skills-label">
              SKILLS YOU'LL LEARN
            </span>

            <h2>
              Develop Skills That Power
              <br />
              Modern Businesses
            </h2>
          </div>

          <p className="ds-skills-intro">
            Gain practical data science and AI skills through hands-on
            learning, real-world projects, and industry-standard tools.
            Build the expertise needed to analyse data, develop machine
            learning models, and solve complex business challenges.
          </p>
        </div>

        {/* SKILL TIMELINE */}

        <div className="ds-skills-timeline">
          <div className="ds-skills-line" />

          {skills.map((skill) => (
            <div className="ds-skills-marker" key={skill.number}>
              <span>{skill.number}</span>
            </div>
          ))}
        </div>

        {/* SKILL CARDS */}

        <div className="ds-skills-grid">
          {skills.map((skill) => (
            <article className="ds-skill-card" key={skill.number}>
              <h3>{skill.title}</h3>
              <p>{skill.description}</p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
