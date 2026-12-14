
import "./SkillsSection.css";

const skills = [
  {
    number: "01",
    title: "Prompt Engineering & Large Language Models",
    description:
      "Master prompt engineering techniques, understand how Large Language Models (LLMs) work, optimise prompts, and generate accurate, high-quality AI responses.",
  },
  {
    number: "02",
    title: "AI Content Creation & Workflow Automation",
    description:
      "Learn to create content, automate repetitive tasks, build AI-powered workflows, and improve productivity using modern Generative AI tools.",
  },
  {
    number: "03",
    title: "Business Applications & Responsible AI",
    description:
      "Apply Generative AI across business, marketing, research, and development while following responsible AI practices and solving real-world business challenges.",
  },
];

export default function SkillsSection() {
  return (
    <section className="genai-skills-section">
      <div className="genai-skills-container">

        <div className="genai-skills-header">
          <div className="genai-skills-heading">
            <span className="genai-skills-label">
              SKILLS YOU'LL LEARN
            </span>

            <h2>
              Develop Practical AI Skills for
              <br />
              the Future of Work
            </h2>
          </div>

          <p className="genai-skills-intro">
            Build in-demand Generative AI skills through hands-on
            learning, real-world AI projects, and practical business
            applications. Learn how to create, automate, optimise,
            and solve problems using today's leading AI technologies.
          </p>
        </div>

        <div className="genai-skills-timeline">
          <div className="genai-skills-line" />

          {skills.map((skill) => (
            <div className="genai-skills-marker" key={skill.number}>
              <span>{skill.number}</span>
            </div>
          ))}
        </div>

        <div className="genai-skills-grid">
          {skills.map((skill) => (
            <article className="genai-skill-card" key={skill.number}>
              <h3>{skill.title}</h3>
              <p>{skill.description}</p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
