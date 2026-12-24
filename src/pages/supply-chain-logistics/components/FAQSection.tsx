
import { useState } from "react";
import { Plus, Minus, ArrowRight } from "lucide-react";
import "./FAQSection.css";
import { getContactPath } from "../../../utils/contactPath";

const faqs = [
  {
    question: "Do I need prior supply chain experience?",
    answer:
      "No. The course is basic to intermediate level and explains each concept from first principles, with worked examples. It suits professionals entering supply chain, people moving over from operations, finance or sales, and early-career practitioners.",
  },
  {
    question: "How is the Supply Chain & Logistics Course delivered?",
    answer:
      "The course runs online over 3.5 months, with 28 weekend sessions on Saturdays and Sundays. Each session is 3 hours, giving 84 contact hours in total.",
  },
  {
    question: "Is analytics really part of every session?",
    answer:
      "Yes. Each of the 28 sessions ends with an analytics topic tied to that session's content, such as forecast accuracy, inventory optimisation, landed cost, cost-to-serve and OTIF dashboards.",
  },
  {
    question: "What is the capstone project?",
    answer:
      "In groups of 4–5, you diagnose a real or realistic supply chain case, apply at least five frameworks from the course, build a financial business case, and give a 20-minute presentation followed by 10 minutes of Q&A.",
  },
  {
    question: "What certificate will I receive?",
    answer:
      "Upon successful completion of the programme, you will receive a Supply Chain & Logistics Certification along with your capstone project to showcase to employers.",
  },
  {
    question: "Will this prepare me for professional certifications?",
    answer:
      "Session 28 outlines pathways such as APICS CSCP and CPIM, CIPS, ISM CPSM and Six Sigma, so you know what to pursue next. This course does not itself award those certifications.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section className="sc-faq-section">
      <div className="sc-faq-decoration" />

      <div className="sc-faq-container">
        {/* LEFT CONTENT */}
        <div className="sc-faq-left">
          <span className="sc-faq-label">
            FREQUENTLY ASKED QUESTIONS
          </span>

          <h2>
            Everything You Need to
            <br className="sc-faq-desktop-break" />
            Know About Our Supply
            <br className="sc-faq-desktop-break" />
            Chain Course
          </h2>

          <a href={getContactPath()} className="sc-faq-advisor-button">
            Speak to an Advisor <ArrowRight size={17} />
          </a>
        </div>

        {/* RIGHT ACCORDION */}
        <div className="sc-faq-list">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                className={`sc-faq-item ${isOpen ? "active" : ""}`}
                key={faq.question}
              >
                <button
                  className="sc-faq-question"
                  onClick={() =>
                    setActiveIndex(isOpen ? -1 : index)
                  }
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>

                  <span className="sc-faq-toggle">
                    {isOpen ? (
                      <Minus size={20} strokeWidth={2.5} />
                    ) : (
                      <Plus size={20} strokeWidth={2.5} />
                    )}
                  </span>
                </button>

                <div
                  className={`sc-faq-answer-wrapper ${
                    isOpen ? "open" : ""
                  }`}
                >
                  <div className="sc-faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
