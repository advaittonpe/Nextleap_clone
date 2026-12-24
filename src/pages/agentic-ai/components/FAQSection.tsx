
import { useState } from "react";
import { Plus, Minus, ArrowRight } from "lucide-react";
import "./FAQSection.css";
import { getContactPath } from "../../../utils/contactPath";

const faqs = [
  {
    question: "Do I need prior AI experience?",
    answer:
      "No prior AI, Machine Learning or Deep Learning experience is required. You do need basic Python programming skills, plus familiarity with REST APIs and JSON. The course then takes you from AI fundamentals to building and deploying agents.",
  },
  {
    question: "How is the Agentic AI Course delivered?",
    answer:
      "The course runs online over 3.5 months, with 28 live sessions on Saturdays and Sundays, supported by hands-on labs, assignments and projects on our learning platform.",
  },
  {
    question: "Will I build real projects?",
    answer:
      "Yes. You will build a production-quality RAG Q&A agent with RAGAS evaluation, an analytics dashboard built on real agent run data, and a final end-to-end multi-agent system deployed with FastAPI and Docker.",
  },
  {
    question: "Which tools and frameworks will I learn?",
    answer:
      "You will work with Python, the OpenAI, Anthropic and Google APIs, LangChain, LlamaIndex, AutoGen, CrewAI, LangGraph, FAISS, Chroma, Pinecone, LangSmith, Weights & Biases, FastAPI, Docker and Neo4j.",
  },
  {
    question: "What certificate will I receive?",
    answer:
      "Upon successful completion of the programme, you will receive an Agentic AI Certification along with a portfolio of practical projects to showcase your skills to employers.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setActiveIndex((current) => current === index ? null : index);
  };

  return (
    <section className="agentic-faq">
      <div className="agentic-faq-wave" />

      <div className="agentic-faq-container">
        {/* LEFT CONTENT */}
        <div className="agentic-faq-left">
          <span className="agentic-faq-label">
            FREQUENTLY ASKED QUESTIONS
          </span>

          <h2>
            Everything You Need to Know About Our Agentic AI Course
          </h2>

          <a href={getContactPath()} className="agentic-faq-button">
            Speak to an Advisor
            <ArrowRight size={18} />
          </a>
        </div>

        {/* RIGHT ACCORDION */}
        <div className="agentic-faq-list">
          {faqs.map((faq, index) => {
            const isActive = activeIndex === index;

            return (
              <article
                className={`agentic-faq-item ${isActive ? "active" : ""}`}
                key={faq.question}
              >
                <button
                  className="agentic-faq-question"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isActive}
                >
                  <span>{faq.question}</span>

                  <span className="agentic-faq-toggle">
                    {isActive ? (
                      <Minus size={19} strokeWidth={2.5} />
                    ) : (
                      <Plus size={19} strokeWidth={2.5} />
                    )}
                  </span>
                </button>

                <div
                  className="agentic-faq-answer-wrapper"
                  aria-hidden={!isActive}
                >
                  <div className="agentic-faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
