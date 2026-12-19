
import "./ToolsSection.css";

const tools = [
  {
    number: "1",
    title: "Leading AI Assistants",
    description:
      "Gain practical experience with ChatGPT, Claude, Gemini, Microsoft Copilot, and Perplexity AI to perform research, automate tasks, generate content, and solve real business challenges.",
  },
  {
    number: "2",
    title: "AI Content & Creative Tools",
    description:
      "Learn to create high-quality text and visuals using DALL·E, Midjourney, and NotebookLM while mastering prompt engineering and AI-powered content creation.",
  },
  {
    number: "3",
    title: "AI Workflows & Automation",
    description:
      "Explore LangChain fundamentals, AI workflow automation, prompt optimisation, and practical business applications to build intelligent AI-powered solutions.",
  },
];

export default function ToolsSection() {
  return (
    <section className="genai-tools-section">
      <div className="genai-tools-container">
        {tools.map((tool) => (
          <article className="genai-tools-item" key={tool.number}>
            <span className="genai-tools-number">{tool.number}</span>

            <h3>{tool.title}</h3>

            <p>{tool.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
