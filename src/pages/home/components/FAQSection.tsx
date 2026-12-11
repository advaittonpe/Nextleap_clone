
import { useState } from "react";
import { ArrowRight, Plus, Minus } from "lucide-react";
import "./FAQSection.css";

interface FAQ {
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    question: "Are NextLeap Education's courses fully online?",
    answer:
      "Yes. Every course is delivered online. Live mentor-led programmes run on a set class schedule, and recorded courses can be watched at any time. Confirm the current course access terms before enrolling.",
  },
  {
    question: "Which course should I choose?",
    answer:
      "Data Analytics covers Excel, SQL, Power BI and Python. Data Science introduces Python, statistics and machine learning. Generative AI explores language models and practical AI workflows. Cyber Security covers security fundamentals and defensive practice. Contact us if you would like help comparing them.",
  },
  {
    question: "Are these courses only for career changers?",
    answer:
      "No. The programmes are also designed for working professionals who want to build practical skills for their current role or explore a new direction.",
  },
  {
    question:
      "What is the difference between a live programme and a recorded course?",
    answer:
      "A live mentor-led programme has scheduled online learning and a mentor-led element. Recorded courses support independent study. Ask the team to confirm current access, support, assessment and certificate terms.",
  },
  {
    question: "What career support is included?",
    answer:
      "Career support varies by programme. Ask the team to confirm the current CV guidance, interview preparation, portfolio feedback and coaching available for your course.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const toggleFAQ = (index: number) => {
    setActiveIndex((current) => current === index ? -1 : index);
  };

  return (
    <section className="faq-section" id="faq">

      {/* DECORATIVE BACKGROUND WAVE */}
      <div className="faq-decoration" aria-hidden="true">
        <svg
          viewBox="0 0 420 390"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {Array.from({ length: 19 }, (_, i) => (
            <path
              key={i}
              d={`M -100 ${90 + i * 5} C 20 ${-20 + i * 8}, 90 ${80 + i * 4}, 190 ${130 + i * 3} S 350 ${220 + i * 3}, 250 ${430 + i * 2}`}
              stroke="url(#faq-wave-gradient)"
              strokeWidth="1.3"
              opacity={0.7 - i * 0.018}
            />
          ))}

          <defs>
            <linearGradient
              id="faq-wave-gradient"
              x1="0"
              y1="0"
              x2="400"
              y2="390"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#A66BEE" />
              <stop offset="1" stopColor="#F08DBB" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="faq-container">

        {/* LEFT CONTENT */}

        <div className="faq-intro">

          <span className="faq-eyebrow">
            FREQUENTLY ASKED QUESTIONS
          </span>

          <h2>
            Have Questions? We're
            <br />
            Here to Help.
          </h2>

          <p>
            Find answers about online courses, learning
            formats and career guidance.
          </p>

          <a
            href="#contact"
            className="faq-advisor-button"
          >
            Talk to an Advisor
            <ArrowRight size={17} />
          </a>

        </div>

        {/* RIGHT FAQ ACCORDION */}

        <div className="faq-list">

          {faqs.map((faq, index) => {
            const isActive = activeIndex === index;

            return (
              <article
                key={faq.question}
                className={`faq-item ${isActive ? "active" : ""}`}
              >

                <button
                  type="button"
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isActive}
                  aria-controls={`faq-answer-${index}`}
                >

                  <span>{faq.question}</span>

                  <span className="faq-toggle-icon">
                    {isActive ? (
                      <Minus size={19} />
                    ) : (
                      <Plus size={19} />
                    )}
                  </span>

                </button>

                <div
                  id={`faq-answer-${index}`}
                  className={`faq-answer-wrapper ${
                    isActive ? "expanded" : ""
                  }`}
                  aria-hidden={!isActive}
                  inert={!isActive}
                >
                  <div className="faq-answer-inner">
                    <div className="faq-answer-divider" />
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
