
import "./SkillsSection.css";

const skillAreas = [
  {
    number: "01",
    title: "LLMs & Prompt Engineering",
    description:
      "Explain core AI, ML and LLM concepts, and write advanced prompts using CoT, ReAct, function calling and structured output techniques.",
  },
  {
    number: "02",
    title: "Agents, RAG & Multi-Agent Systems",
    description:
      "Build single and multi-agent systems with LangChain, LlamaIndex, AutoGen, CrewAI and LangGraph, and design RAG pipelines with vector databases.",
  },
  {
    number: "03",
    title: "Reliability, Evaluation & Deployment",
    description:
      "Apply planning and human-in-the-loop patterns, measure agent performance with analytics metrics, and deploy agents as APIs with Docker and LangSmith.",
  },
];

export default function SkillsSection() {
  return (
    <section className="agentic-skills">
      <div className="agentic-skills-container">

        {/* SECTION HEADER */}
        <div className="agentic-skills-header">
          <div className="agentic-skills-heading">
            <span className="agentic-skills-label">
              SKILLS YOU'LL LEARN
            </span>

            <h2>
              Build the Skills Behind Modern
              <br />
              AI Agents
            </h2>
          </div>

          <p className="agentic-skills-intro">
            Develop practical agentic AI skills with industry-standard
            frameworks. Graduate able to build agents, ground them in
            your data, make them reliable and safe, and run them in
            production.
          </p>
        </div>

        {/* TIMELINE */}
        <div className="agentic-skills-timeline">
          <div className="agentic-skills-line" />

          {skillAreas.map((skill) => (
            <div className="agentic-skill-column" key={skill.number}>
              <div className="agentic-skill-number">
                {skill.number}
              </div>

              <h3>{skill.title}</h3>

              <p>{skill.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
