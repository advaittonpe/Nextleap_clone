
import { useState } from "react";
import { useParams } from "react-router-dom";
import "./CyberSecurityEbook.css";
import Footer from "../home/components/Footer";

const chapters = [
  {
    title: "Security foundations",
    description:
      "Understand confidentiality, integrity and availability, plus the people and processes behind a secure environment.",
  },
  {
    title: "Threats and attack surfaces",
    description:
      "Explore common threat categories, vulnerabilities, social engineering and how risk changes across connected systems.",
  },
  {
    title: "Networks and endpoint basics",
    description:
      "Build familiarity with core network concepts, devices, access controls and defensive layers.",
  },
  {
    title: "Identity, data and response",
    description:
      "Review authentication, data protection, monitoring and the first steps in responding to a suspected incident.",
  },
  {
    title: "Practice and next steps",
    description:
      "Use scenario prompts to consolidate your understanding and identify a suitable path for deeper study.",
  },
];

const benefits = [
  {
    title: "Start with the foundations",
    description:
      "Build a clear mental model of the field before moving into more involved topics.",
  },
  {
    title: "Connect ideas to tasks",
    description:
      "Relate key concepts to common workflows, decisions and workplace situations.",
  },
  {
    title: "Review and reflect",
    description:
      "Use prompts to check understanding and identify the areas you want to explore next.",
  },
];

const faqs = [
  {
    question: "Is this an online course?",
    answer:
      "No. It is presented as a self-paced e-book/workbook. It does not include live teaching or placement support.",
  },
  {
    question: "How do I receive the e-book?",
    answer:
      "Contact our team to confirm current availability, delivery format and fulfilment steps before making a purchase.",
  },
  {
    question: "Can I buy all the e-books together?",
    answer:
      "The e-book collection page lists the proposed bundle. Ask the team to confirm bundle contents, price and availability.",
  },
  {
    question: "Are the displayed prices final?",
    answer:
      "Prices are region-aware indicative prices. Confirm the current price, tax treatment, file format and delivery details with NextLeap Education.",
  },
];

export default function CyberSecurityEbook() {
  const { region = "uk" } = useParams();
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const selectedRegion = region.toLowerCase();

  const currency =
    selectedRegion === "in" || selectedRegion === "india"
      ? "₹"
      : selectedRegion === "us"
      ? "$"
      : selectedRegion === "au"
      ? "A$"
      : "£";

  const price =
    selectedRegion === "in" || selectedRegion === "india"
      ? "2,499"
      : selectedRegion === "us"
      ? "65"
      : selectedRegion === "au"
      ? "95"
      : "50";

  const regionName =
    selectedRegion === "in" || selectedRegion === "india"
      ? "India"
      : selectedRegion === "us"
      ? "US"
      : selectedRegion === "au"
      ? "Australia"
      : "UK";

  return (
    <>
      <main className="cse-page">
        {/* HERO */}
        <section className="cse-hero">
          <div className="cse-breadcrumb">
            <a href={`/${region}`}>Home</a>
            <span>/</span>
            <a href={`/${region}/ebooks`}>E-books</a>
            <span>/</span>
            <span>Cyber Security</span>
          </div>

          <div className="cse-hero-container">
            <div className="cse-hero-content">
              <span className="cse-eyebrow">
                NEXTLEAP PRACTICAL WORKBOOK
              </span>

              <h1>
                Build a stronger foundation in cyber security
              </h1>

              <p>
                Explore security principles, common threats and practical
                ways to think about protecting systems and information
                through a focused self-study guide.
              </p>

              <div className="cse-hero-actions">
                <a href="#cse-enquiry" className="cse-btn cse-btn-primary">
                  Ask about this e-book <span>→</span>
                </a>

                <a href="#cse-chapters" className="cse-btn cse-btn-light">
                  See what’s inside
                </a>
              </div>

              <small>
                A self-paced digital learning resource · {regionName} pricing shown
              </small>
            </div>

            <div
              className="cse-book-visual"
              aria-label="Cyber Security e-book cover"
            >
              <div className="cse-book cse-book-back">
                <span>NEXTLEAP WORKBOOK</span>
                <strong>Security</strong>
              </div>

              <div className="cse-book cse-book-front">
                <span>NEXTLEAP EDUCATION · FIELD GUIDE</span>
                <strong>
                  CYBER
                  <br />
                  SECURITY
                </strong>
                <small>Concepts, examples and practice prompts</small>
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTERS AND PRICE */}
        <section className="cse-explore" id="cse-chapters">
          <div className="cse-explore-container">
            <div className="cse-chapters">
              <span className="cse-eyebrow">
                A STRUCTURED LEARNING COMPANION
              </span>

              <h2>What you’ll explore</h2>

              <p className="cse-section-intro">
                Use the chapters as a guided path: learn a concept,
                connect it to a realistic task, then check your
                understanding with practice.
              </p>

              <div className="cse-chapter-list">
                {chapters.map((chapter, index) => (
                  <article className="cse-chapter" key={chapter.title}>
                    <span className="cse-chapter-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div>
                      <h3>{chapter.title}</h3>
                      <p>{chapter.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <aside className="cse-price-card" id="cse-enquiry">
              <span className="cse-eyebrow">
                DIGITAL LEARNING RESOURCE
              </span>

              <h3>Cyber Security E-book</h3>

              <p>
                Independent study material for learners who want a
                practical introduction and a place to work through ideas.
              </p>

              <div className="cse-price">
                {currency}{price}
              </div>

              <small className="cse-price-note">
                Indicative regional price · confirm format and delivery
                with our team
              </small>

              <a
                className="cse-btn cse-btn-primary cse-enquiry-btn"
                href={`mailto:support@nextleapeducation.com?subject=${encodeURIComponent(
                  "Cyber Security E-book Enquiry"
                )}`}
              >
                Enquire about this e-book
              </a>

              <div className="cse-notice">
                This website does not process e-book payments or deliver
                downloads yet. Contact us to confirm availability, file
                format and purchase steps.
              </div>

              <ul className="cse-check-list">
                <li>Clear, self-paced chapter sequence</li>
                <li>Practical examples and reflection prompts</li>
                <li>Designed to complement guided learning</li>
              </ul>

              <a href={`/${region}/ebooks`} className="cse-browse-link">
                Browse all e-books →
              </a>
            </aside>
          </div>
        </section>

        {/* BENEFITS */}
        <section className="cse-benefits">
          <div className="cse-section-container">
            <div className="cse-section-heading">
              <span className="cse-eyebrow">
                BUILD UNDERSTANDING AT YOUR PACE
              </span>

              <h2>Made for learning through practice</h2>

              <p>
                Keep your learning focused with a mix of plain-language
                explanations, practical context and opportunities to
                apply each idea.
              </p>
            </div>

            <div className="cse-benefit-grid">
              {benefits.map((benefit) => (
                <article className="cse-benefit-card" key={benefit.title}>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="cse-faq">
          <div className="cse-section-container">
            <div className="cse-section-heading">
              <span className="cse-eyebrow">HELPFUL DETAILS</span>
              <h2>Frequently asked questions</h2>
            </div>

            <div className="cse-faq-list">
              {faqs.map((faq, index) => {
                const isOpen = activeFaq === index;

                return (
                  <article className="cse-faq-item" key={faq.question}>
                    <button
                      className="cse-faq-question"
                      onClick={() =>
                        setActiveFaq(isOpen ? null : index)
                      }
                      aria-expanded={isOpen}
                    >
                      <span>
                        <span className="cse-faq-arrow">
                          {isOpen ? "▾" : "▸"}
                        </span>
                        {faq.question}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="cse-faq-answer">
                        {faq.answer}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
