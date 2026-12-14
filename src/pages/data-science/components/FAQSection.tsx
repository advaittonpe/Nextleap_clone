
import { useState } from "react";
import { Plus, Minus, ArrowRight } from "lucide-react";
import "./FAQSection.css";

const faqs = [
  {
    question: "Do I need coding experience?",
    answer:
      "No. Our Online Data Science Course is beginner-friendly. We teach Python programming and core data science concepts from the ground up before moving into machine learning and AI.",
  },
  {
    question: "Will I learn Machine Learning?",
    answer:
      "Yes. The programme includes a comprehensive Machine Learning curriculum covering supervised learning, unsupervised learning, predictive modelling, feature engineering, and real-world AI applications.",
  },
  {
    question: "Is the programme fully online?",
    answer:
      "Yes. Learn from anywhere through live online sessions, recorded lectures, practical coding exercises, projects, assessments, and our interactive Learning Management System.",
  },
  {
    question: "Does the programme include career support?",
    answer:
      "Yes. You'll receive CV guidance, LinkedIn optimisation, portfolio development, mock interviews, career coaching, and placement support to help you prepare for Data Science opportunities.",
  },
  {
    question: "What certification will I receive?",
    answer:
      "After successfully completing the programme, you'll receive a recognised Data Science Certification along with a portfolio of industry projects and a capstone project to showcase your practical skills.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  return (
    <section className="ds-faq-section">
      <div className="ds-faq-wave" aria-hidden="true" />

      <div className="ds-faq-container">
        {/* LEFT CONTENT */}
        <div className="ds-faq-left">
          <span className="ds-faq-label">
            FREQUENTLY ASKED QUESTIONS
          </span>

          <h2>
            Everything You Need to
            <br />
            Know About Our Data
            <br />
            Science Course
          </h2>

          <a href="#contact" className="ds-faq-advisor-button">
            Speak to an Advisor <ArrowRight size={17} />
          </a>
        </div>

        {/* RIGHT ACCORDION */}
        <div className="ds-faq-list">
          {faqs.map((faq, index) => {
            const isActive = activeIndex === index;

            return (
              <article
                className={`ds-faq-item ${isActive ? "active" : ""}`}
                key={faq.question}
              >
                <button
                  className="ds-faq-question"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isActive}
                >
                  <span>{faq.question}</span>

                  <span className="ds-faq-toggle">
                    {isActive ? (
                      <Minus size={18} />
                    ) : (
                      <Plus size={18} />
                    )}
                  </span>
                </button>

                <div
                  className={`ds-faq-answer-wrapper ${
                    isActive ? "open" : ""
                  }`}
                >
                  <div className="ds-faq-answer">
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
