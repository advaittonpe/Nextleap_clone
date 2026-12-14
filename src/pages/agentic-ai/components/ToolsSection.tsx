
import "./ToolsSection.css";

const tools = [
  "Python 3.10+",
  "OpenAI / Anthropic / Google APIs",
  "LangChain",
  "LlamaIndex",
  "AutoGen",
  "CrewAI",
  "LangGraph",
  "FAISS",
  "Chroma",
  "Pinecone",
  "LangSmith",
  "Weights & Biases",
  "FastAPI",
  "Docker",
  "Neo4j",
];

export default function ToolsSection() {
  return (
    <section className="agentic-tools">
      <div className="agentic-tools-container">
        <div className="agentic-tools-label">
          TOOLS & TECHNOLOGIES
        </div>

        <h2>The Agentic AI Stack You'll Work With</h2>

        <div className="agentic-tools-list">
          {tools.map((tool) => (
            <div className="agentic-tool-badge" key={tool}>
              {tool}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
