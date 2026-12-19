import { useState } from "react";
import { Link } from "react-router-dom";
import "./FAQSection.css";

const faqs = [
  {
    question: "What is NextLeap Educations?",
    answer:
      "NextLeap Educations is a career-focused online learning provider that equips learners with practical skills, expert mentorship, and career support to prepare for opportunities in today's technology industry.",
  },
  {
    question: "What makes NextLeap Educations different?",
    answer:
      "Our programmes combine industry-led training, hands-on projects, flexible online learning, and personalised career support to help learners build confidence and develop job-ready skills.",
  },
  {
    question: "Who are your programmes designed for?",
    answer:
      "Our programmes are designed for beginners, career changers, graduates, and professionals looking to upskill or transition into high-demand technology careers.",
  },
  {
    question: "How does NextLeap support learners beyond the classroom?",
    answer:
      "We provide ongoing career guidance, CV reviews, LinkedIn optimisation, interview preparation, portfolio support, and mentorship to help learners confidently pursue their career goals.",
  },
  {
    question: "How can I start my learning journey?",
    answer:
      "Simply explore our programmes or book a free Strategy Call with our advisors. We'll help you identify the right learning path based on your experience, interests, and career aspirations.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="about-faq">
      <div className="about-faq-wave" aria-hidden="true" />

      <div className="about-faq-container">
        <div className="about-faq-left">
          <span className="about-faq-label">
            FREQUENTLY ASKED QUESTIONS
          </span>

          <h2>
            Learn More About
            <br />
            NextLeap Educations
          </h2>

          <p>
            Find answers to common questions about our mission,
            learning approach, career support, and what makes
            NextLeap Educations different.
          </p>

          <Link to="/uk/contact-us" className="about-faq-contact">
            Contact Our Team <span>→</span>
          </Link>
        </div>

        <div className="about-faq-list">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <article
                className={`about-faq-item ${isOpen ? "active" : ""}`}
                key={faq.question}
              >
                <button
                  className="about-faq-question"
                  onClick={() =>
                    setActiveIndex(isOpen ? null : index)
                  }
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>

                  <span className="about-faq-icon">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className="about-faq-answer">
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