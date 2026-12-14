
import { useState } from "react";
import "./FAQSection.css";

const faqs = [
  {
    question: "Do I need prior experience?",
    answer:
      "No. Our Online Data Analytics Course is designed for beginners as well as professionals looking to upskill. You'll start with the fundamentals before progressing to advanced concepts and real-world projects.",
  },
  {
    question: "Is this an Online Data Analytics Course?",
    answer:
      "Yes. The programme is delivered entirely online through our learning platform, combining live expert-led sessions with self-paced learning, recorded classes, assignments, and hands-on projects.",
  },
  {
    question: "Will I work on real projects?",
    answer:
      "Yes. You'll work on practical projects inspired by real business challenges, helping you build a professional portfolio and apply your data analytics skills.",
  },
  {
    question: "Is career support included?",
    answer:
      "Yes. The programme includes career guidance, CV and LinkedIn support, interview preparation, and guidance from experienced mentors.",
  },
  {
    question: "What certificate will I receive?",
    answer:
      "On successful completion of the programme, you'll receive a recognised Data Analytics programme completion certificate.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const toggleFAQ = (index: number) => {
    setActiveIndex((current) => current === index ? -1 : index);
  };

  return (
    <section className="faq-section" id="faq">
      <div className="faq-container">

        <div className="faq-left">
          <span className="faq-label">
            FREQUENTLY ASKED QUESTIONS
          </span>

          <h2>
            Everything You Need to
            <br />
            Know About Our Data
            <br />
            Analytics Course
          </h2>

          <a href="#contact" className="faq-advisor-button">
            Speak to an Advisor <span>→</span>
          </a>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <article
                className={`faq-item ${isOpen ? "faq-item-open" : ""}`}
                key={faq.question}
              >
                <button
                  className="faq-question"
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span>{faq.question}</span>

                  <span className="faq-toggle-icon">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {/* Keep the answer mounted for smooth closing */}
                <div
                  id={`faq-answer-${index}`}
                  className="faq-answer-wrapper"
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                >
                  <div className="faq-answer">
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
