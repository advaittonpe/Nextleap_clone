
import { useState } from "react";
import { Plus, Minus, ArrowRight } from "lucide-react";
import "./FAQSection.css";
import { getContactPath } from "../../../utils/contactPath";

const faqs = [
  {
    question: "Do I need an IT background?",
    answer:
      "No. Our Online Cyber Security Course is designed for beginners as well as professionals looking to develop practical cyber security skills. The programme starts with the fundamentals before progressing to advanced security concepts.",
  },
  {
    question: "Will I learn ethical hacking?",
    answer:
      "Yes. The programme includes practical Ethical Hacking training where you'll learn vulnerability assessment, penetration testing fundamentals, and industry-standard tools used to identify security risks.",
  },
  {
    question: "Does the programme include SOC training?",
    answer:
      "Yes. You'll gain hands-on experience with Security Operations Centre (SOC) concepts, security monitoring, threat detection, incident response, and real-world cyber security scenarios.",
  },
  {
    question: "Is career support included?",
    answer:
      "Yes. We provide CV reviews, LinkedIn optimisation, interview preparation, mock interviews, career coaching, and placement support to help you prepare for cyber security job opportunities.",
  },
  {
    question: "What certification will I receive?",
    answer:
      "Upon successfully completing the programme, you'll receive a recognised Cyber Security Certification along with a practical project portfolio that demonstrates your job-ready cyber security skills.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="cyber-faq-section">
      <div className="cyber-faq-container">

        <div className="cyber-faq-left">
          <span className="cyber-faq-label">
            FREQUENTLY ASKED QUESTIONS
          </span>

          <h2>
            Everything You Need to
            <br />
            Know About Our Cyber
            <br />
            Security Course
          </h2>

          <a href={getContactPath()} className="cyber-faq-button">
            Speak to an Advisor <ArrowRight size={17} />
          </a>

          <div className="cyber-faq-decoration" />
        </div>

        <div className="cyber-faq-list">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <article
                className={`cyber-faq-item ${isOpen ? "active" : ""}`}
                key={faq.question}
              >
                <button
                  className="cyber-faq-question"
                  onClick={() =>
                    setActiveIndex(isOpen ? null : index)
                  }
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>

                  <span className="cyber-faq-toggle">
                    {isOpen ? (
                      <Minus size={19} />
                    ) : (
                      <Plus size={19} />
                    )}
                  </span>
                </button>

                <div
                  className={`cyber-faq-answer ${
                    isOpen ? "show" : ""
                  }`}
                  aria-hidden={!isOpen}
                >
                  <div className="cyber-faq-answer-inner">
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
