
import { useState } from "react";
import "./FAQSection.css";
import { getContactPath } from "../../../utils/contactPath";

const faqs = [
  {
    question: "Do I need h prior experience?",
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
      "Yes. You'll complete industry-inspired projects, case studies, and an end-to-end capstone project to build a professional portfolio that showcases your practical data analytics skills.",
  },
  {
    question: "Is career support included?",
    answer:
      "Yes. We provide career coaching, CV reviews, LinkedIn optimisation, mock interviews, portfolio guidance, and employability support to help you prepare confidently for job opportunities.",
  },
  {
    question: "What certificate will I receive?",
    answer:
      "Upon successful completion of the programme, you'll receive a recognised Data Analytics Certification along with a portfolio of practical projects to showcase your skills to employers.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="da-faq-section" id="faq">
      {/* Decorative wave */}
      <svg
        className="da-faq-wave"
        viewBox="0 0 420 430"
        fill="none"
        aria-hidden="true"
      >
        {Array.from({ length: 22 }).map((_, index) => (
          <path
            key={index}
            d={`M -100 ${90 + index * 4} C 10 ${-10 + index * 4}, 100 ${
              20 + index * 4
            }, 175 ${95 + index * 4} S 280 ${180 + index * 4}, 220 ${
              260 + index * 4
            } S 290 ${360 + index * 2}, 340 ${450 + index * 2}`}
            stroke="url(#faqWaveGradient)"
            strokeWidth="1.1"
            opacity="0.65"
          />
        ))}

        <defs>
          <linearGradient
            id="faqWaveGradient"
            x1="0"
            y1="0"
            x2="400"
            y2="400"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#a88af2" />
            <stop offset="1" stopColor="#f08cb8" />
          </linearGradient>
        </defs>
      </svg>

      <div className="da-faq-container">
        {/* LEFT CONTENT */}

        <div className="da-faq-left">
          <span className="da-faq-label">
            FREQUENTLY ASKED QUESTIONS
          </span>

          <h2>
            Everything You Need to
            <br />
            Know About Our Data
            <br />
            Analytics Course
          </h2>

          <a href={getContactPath()} className="da-faq-advisor-button">
            Speak to an Advisor <span>→</span>
          </a>
        </div>

        {/* RIGHT ACCORDION */}

        <div className="da-faq-list">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <article
                className={`da-faq-item ${isOpen ? "active" : ""}`}
                key={faq.question}
              >
                <button
                  className="da-faq-question"
                  onClick={() =>
                    setActiveIndex(isOpen ? null : index)
                  }
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>

                  <span className="da-faq-icon">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className="da-faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
