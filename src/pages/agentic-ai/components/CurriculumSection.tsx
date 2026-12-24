
import { useState } from "react";
import "./CurriculumSection.css";
import { getContactPath } from "../../../utils/contactPath";

const modules = [
  {
    title: "Module 01: Foundations of AI & Agentic Systems",
    sessions: "Sessions 1–4",
    description:
      "AI, ML and Generative AI fundamentals, how LLMs work, what makes a system agentic, and how to evaluate it.",
    topics: [
      "AI, ML, Deep Learning & Generative AI landscape",
      "LLM architecture, tokens, embeddings & sampling",
      "Agent loop and agent taxonomy",
      "Evaluation metrics: BLEU, ROUGE, latency & cost",
    ],
  },
  {
    title: "Module 02: Prompt Engineering & LLM Interaction",
    sessions: "Sessions 5–7",
    description:
      "Go from basic prompts to production patterns such as CoT, ReAct, function calling and structured outputs.",
    topics: [
      "Zero-shot, few-shot, CoT and ReAct prompting",
      "Function calling & Pydantic structured outputs",
      "Context management & prompt caching",
      "Hallucination mitigation & prompt A/B testing",
    ],
  },
  {
    title: "Module 03: Agent Architectures & Frameworks",
    sessions: "Sessions 8–12",
    description:
      "Design single-agent and multi-agent systems using the leading frameworks in the ecosystem.",
    topics: [
      "ReAct and Plan-and-Execute patterns",
      "LangChain, LCEL, tools and memory",
      "LlamaIndex and AutoGen",
      "CrewAI & custom tool design, agent analytics",
    ],
  },
  {
    title: "Module 04: Retrieval-Augmented Generation (RAG)",
    sessions: "Sessions 13–16",
    description:
      "Build RAG pipelines with vector databases, advanced retrieval techniques and RAGAS evaluation.",
    topics: [
      "Naive RAG with FAISS",
      "Vector databases: Chroma, Pinecone, hybrid search",
      "Advanced RAG and retrieval quality",
      "RAG evaluation with RAGAS",
    ],
  },
  {
    title: "Module 05: Planning, Reasoning & Decision-Making",
    sessions: "Sessions 17–20",
    description:
      "Make agents reliable with reasoning strategies, task planning and human-in-the-loop controls.",
    topics: [
      "Chain-of-Thought, Tree-of-Thought and self-reflection",
      "Task planning, decomposition and replanning",
      "Decision-making under uncertainty & HITL",
      "Reasoning analytics and mid-course project",
    ],
  },
  {
    title: "Module 06: Memory Systems & Knowledge Management",
    sessions: "Sessions 21–23",
    description:
      "Give agents short-term, long-term and structured memory, and measure the quality of what they know.",
    topics: [
      "Agent memory architecture and episodic memory",
      "Knowledge graphs, Neo4j and Graph RAG",
      "Memory analytics and knowledge quality",
    ],
  },
  {
    title: "Module 07: Multi-Agent Systems & Orchestration",
    sessions: "Sessions 24–26",
    description:
      "Coordinate teams of agents with roles, communication, workflows, parallelism and handoffs using LangGraph.",
    topics: [
      "Multi-agent design, roles and communication",
      "Orchestration, parallel workflows and handoffs",
      "Multi-agent analytics dashboard",
    ],
  },
  {
    title: "Module 08: Safety, Ethics & Deployment",
    sessions: "Sessions 27–28",
    description:
      "Secure, deploy and monitor agents in production, then present your final project.",
    topics: [
      "AI safety, security and responsible AI",
      "Threat modelling and hardening agents",
      "Deployment with FastAPI & Docker, LLMOps with LangSmith",
      "Final project showcase",
    ],
  },
];

export default function CurriculumSection() {
  const [openModule, setOpenModule] = useState<number | null>(0);

  const toggleModule = (index: number) => {
    setOpenModule((current) => (current === index ? null : index));
  };

  return (
    <section className="agentic-curriculum" id="curriculum">
      <div className="agentic-curriculum-container">
        <div className="agentic-curriculum-label">
          CURRICULUM OVERVIEW
        </div>

        <h2 className="agentic-curriculum-heading">
          8 Modules. 28 Sessions. One Deployed
          <br className="agentic-curriculum-desktop-break" />
          Agent System.
        </h2>

        <div className="agentic-curriculum-list">
          {modules.map((module, index) => {
            const isOpen = openModule === index;

            return (
              <article
                className={`agentic-module ${isOpen ? "active" : ""}`}
                key={module.title}
              >
                <button
                  type="button"
                  className="agentic-module-trigger"
                  onClick={() => toggleModule(index)}
                  aria-expanded={isOpen}
                  aria-controls={`agentic-module-content-${index}`}
                >
                  <span className="agentic-module-title">
                    {module.title}
                    <span className="agentic-module-sessions">
                      ({module.sessions})
                    </span>
                  </span>

                  <span
                    className="agentic-module-icon"
                    aria-hidden="true"
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                <div
                  id={`agentic-module-content-${index}`}
                  className="agentic-module-content-wrapper"
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                >
                  <div className="agentic-module-content-inner">
                    <div className="agentic-module-content">
                      <p>{module.description}</p>

                      <ul>
                        {module.topics.map((topic) => (
                          <li key={topic}>{topic}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="agentic-curriculum-footer">
          <a
            href={getContactPath()}
            className="agentic-curriculum-download"
          >
            Download Full Curriculum <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
