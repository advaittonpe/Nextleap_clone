
import { useState } from "react";
import { Plus, Minus, ArrowRight } from "lucide-react";
import "./FAQSection.css";
import { getContactPath } from "../../../utils/contactPath";

const faqItems = [
  {
    question: "Do I need prior investment banking experience?",
    answer:
      "No prior investment banking experience is needed. You should have basic accounting knowledge and be comfortable with Excel. The course takes you from basic to intermediate level.",
  },
  {
    question: "How is the Investment Banking Course delivered?",
    answer:
      "The course runs online over 3.5 months with 28 weekend sessions on Saturdays and Sundays. Each session lasts 3 to 4 hours and combines lecture, live modelling and case discussion.",
  },
  {
    question: "Which models will I build?",
    answer:
      "You will build DCF, trading comps and precedent transaction valuation models, an integrated 3-statement financial model with scenario analysis, and a leveraged buyout (LBO) model with IRR and MOIC.",
  },
  {
    question: "Will I work on real case studies?",
    answer:
      "Yes. Models are built on live market data, you will complete a full valuation of a real listed company as a mid-course case study, and the course ends with a capstone deal simulation from mandate to pitch.",
  },
  {
    question: "What certificate will I receive?",
    answer:
      "Upon successful completion of the programme, you will receive an Investment Banking Certification along with a portfolio of models and deal work to showcase your skills to employers.",
  },
];

export default function FAQSection() {
  const [activeItem, setActiveItem] = useState<number | null>(0);

  return (
    <section className="ib-faq-section">
      <div className="ib-faq-wave" aria-hidden="true" />

      <div className="ib-faq-container">
        {/* LEFT CONTENT */}
        <div className="ib-faq-left">
          <span className="ib-faq-label">
            FREQUENTLY ASKED QUESTIONS
          </span>

          <h2>
            Everything You Need to
            <br />
            Know About Our
            <br />
            Investment Banking
            <br />
            Course
          </h2>

          <a href={getContactPath()} className="ib-faq-advisor-button">
            Speak to an Advisor <ArrowRight size={17} />
          </a>
        </div>

        {/* RIGHT ACCORDION */}
        <div className="ib-faq-list">
          {faqItems.map((item, index) => {
            const isOpen = activeItem === index;

            return (
              <article
                className={`ib-faq-item ${isOpen ? "active" : ""}`}
                key={item.question}
              >
                <button
                  type="button"
                  className="ib-faq-question"
                  onClick={() =>
                    setActiveItem(isOpen ? null : index)
                  }
                  aria-expanded={isOpen}
                >
                  <span>{item.question}</span>

                  <span className="ib-faq-toggle">
                    {isOpen ? (
                      <Minus size={20} />
                    ) : (
                      <Plus size={20} />
                    )}
                  </span>
                </button>

                <div
                  className={`ib-faq-answer-wrapper ${
                    isOpen ? "open" : ""
                  }`}
                  aria-hidden={!isOpen}
                >
                  <div className="ib-faq-answer">
                    <p>{item.answer}</p>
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
