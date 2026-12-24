
import { useState } from "react";
import { Plus, Minus, ArrowRight } from "lucide-react";
import "./FAQSection.css";
import { getContactPath } from "../../../utils/contactPath";

const faqs = [
  {
    question: "Do I need technical or coding experience?",
    answer:
      "No. Our Online Generative AI Course is designed for beginners as well as professionals. You'll learn AI concepts step by step before progressing to advanced prompting, automation, and real-world AI applications.",
  },
  {
    question: "Will I learn Prompt Engineering?",
    answer:
      "Yes. Prompt Engineering is one of the core modules. You'll learn beginner to advanced prompting techniques, prompt optimisation, and how to generate accurate AI outputs across multiple AI platforms.",
  },
  {
    question: "Which AI tools will I use during the programme?",
    answer:
      "You'll gain practical experience with ChatGPT, Claude, Gemini, Microsoft Copilot, Perplexity AI, DALL·E, Midjourney, NotebookLM, and introductory LangChain through hands-on exercises and projects.",
  },
  {
    question: "Will I build real AI projects?",
    answer:
      "Absolutely. You'll work on industry-inspired AI projects, workflow automation, prompt engineering challenges, and a capstone project that helps you build a professional AI portfolio.",
  },
  {
    question: "What certification will I receive?",
    answer:
      "Upon successful completion of the programme, you'll receive an industry-recognised Generative AI Certification along with an AI project portfolio that showcases your practical skills to employers.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  return (
    <section className="ga-faq-section">
      <div className="ga-faq-wave" />

      <div className="ga-faq-container">
        <div className="ga-faq-left">
          <span className="ga-faq-eyebrow">
            FREQUENTLY ASKED QUESTIONS
          </span>

          <h2>
            Everything You Need to
            <br />
            Know About Our
            <br />
            Generative AI Course
          </h2>

          <a href={getContactPath()} className="ga-faq-advisor-button">
            Speak to an Advisor <ArrowRight size={17} />
          </a>
        </div>

        <div className="ga-faq-list">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <article
                className={`ga-faq-item ${isOpen ? "active" : ""}`}
                key={faq.question}
              >
                <button
                  className="ga-faq-question"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>

                  <span className="ga-faq-toggle">
                    {isOpen ? (
                      <Minus size={17} strokeWidth={2.5} />
                    ) : (
                      <Plus size={17} strokeWidth={2.5} />
                    )}
                  </span>
                </button>

                <div
                  className={`ga-faq-answer-wrapper ${
                    isOpen ? "open" : ""
                  }`}
                >
                  <div className="ga-faq-answer">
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
