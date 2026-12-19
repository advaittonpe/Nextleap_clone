
import { useState } from "react";
import { useParams } from "react-router-dom";
import "./DataAnalyticsEbook.css";
import Footer from "../home/components/Footer";

const chapters = [
  {
    number: "01",
    title: "Introduction to data analytics",
    description:
      "Practise framing a data question, recognising common data types and understanding how analysis supports decisions.",
  },
  {
    number: "02",
    title: "Advanced Excel",
    description:
      "Work with formulas, data cleaning, manipulation, visualisation and spreadsheet automation concepts.",
  },
  {
    number: "03",
    title: "SQL",
    description:
      "Build familiarity with queries, filtering, grouping, joins, conditional logic and stored-procedure concepts.",
  },
  {
    number: "04",
    title: "Power BI",
    description:
      "Follow a reporting workflow that includes importing data, transforming it, building reports and understanding DAX.",
  },
  {
    number: "05",
    title: "Tableau",
    description:
      "Practise connecting to data, creating visualisations and designing dashboards around a brief.",
  },
  {
    number: "06",
    title: "Python for analysis",
    description:
      "Explore Python foundations, data structures, NumPy, pandas, visualisation and introductory statistical analysis.",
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

export default function DataAnalyticsEbook() {
  const { region = "uk" } = useParams();
  const [activeFaq, setActiveFaq] = useState<number[]>([]);

  const toggleFaq = (index: number) => {
    setActiveFaq((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    );
  };

  const currency = region.toLowerCase() === "in" || region.toLowerCase() === "india"
    ? "₹"
    : region.toLowerCase() === "us"
    ? "$"
    : region.toLowerCase() === "au"
    ? "A$"
    : "£";

  const price = region.toLowerCase() === "in" || region.toLowerCase() === "india"
    ? "2,499"
    : region.toLowerCase() === "us"
    ? "65"
    : region.toLowerCase() === "au"
    ? "95"
    : "50";

  return (
    <main className="ebook-page">
      {/* HERO */}
      <section className="ebook-hero">
        <div className="ebook-container">
          <div className="ebook-breadcrumb">
            <a href={`/${region}`}>Home</a>
            <span>/</span>
            <a href={`/${region}/ebooks`}>E-books</a>
            <span>/</span>
            <span>Data Analytics</span>
          </div>

          <div className="ebook-hero-content">
            <div className="ebook-hero-copy">
              <span className="ebook-eyebrow">
                NEXTLEAP PRACTICAL WORKBOOK
              </span>

              <h1>
                Practise the tools
                <br />
                behind everyday
                <br />
                data analysis
              </h1>

              <p>
                Work through practice tasks across Excel, SQL, Power BI,
                Tableau and Python, arranged as a guided path from data
                fundamentals to analysis and reporting.
              </p>

              <div className="ebook-hero-actions">
                <a href="#ebook-enquiry" className="ebook-primary-btn">
                  Ask about this e-book <span>→</span>
                </a>

                <a href="#ebook-chapters" className="ebook-secondary-btn">
                  See what’s inside
                </a>
              </div>

              <small>
                A self-paced digital learning resource · Regional pricing shown
              </small>
            </div>

            <div className="ebook-hero-art">
              <div className="ebook-book ebook-book-back">
                <span>NEXTLEAP WORKBOOK</span>
                <strong>Data<br />Analytics</strong>
                <small>Practice workbook</small>
              </div>

              <div className="ebook-book ebook-book-front">
                <span>NEXTLEAP EDUCATION · FIELD GUIDE</span>
                <strong>DATA<br />ANALYTICS</strong>
                <small>Concepts, examples and practice prompts</small>
                <div className="ebook-book-orbit" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTERS + PRICE CARD */}
      <section className="ebook-explore" id="ebook-chapters">
        <div className="ebook-container ebook-explore-grid">
          <div className="ebook-chapters">
            <span className="ebook-eyebrow">
              A STRUCTURED LEARNING COMPANION
            </span>

            <h2>What you’ll explore</h2>

            <p className="ebook-section-description">
              Use the chapters as a guided path: learn a concept, connect it
              to a realistic task, then check your understanding with practice.
            </p>

            <div className="ebook-chapter-list">
              {chapters.map((chapter) => (
                <article className="ebook-chapter" key={chapter.number}>
                  <span className="ebook-chapter-number">
                    {chapter.number}
                  </span>
                  <div>
                    <h3>{chapter.title}</h3>
                    <p>{chapter.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside className="ebook-price-card" id="ebook-enquiry">
            <span className="ebook-eyebrow">DIGITAL LEARNING RESOURCE</span>
            <h3>Data Analytics E-book</h3>
            <p>
              Independent study material for learners who want a practical
              introduction and a place to work through ideas.
            </p>

            <div className="ebook-price">
              {currency}{price}
            </div>

            <small>
              Indicative regional price · confirm format and delivery with our team
            </small>

            <a href="/contact-us" className="ebook-primary-btn ebook-price-btn">
              Enquire about this e-book
            </a>

            <div className="ebook-notice">
              This website does not process e-book payments or deliver
              downloads yet. Contact us to confirm availability, file format
              and purchase steps.
            </div>

            <ul className="ebook-benefits">
              <li>Clear, self-paced chapter sequence</li>
              <li>Practical examples and reflection prompts</li>
              <li>Designed to complement guided learning</li>
            </ul>

            <a href={`/${region}/ebooks`} className="ebook-browse-link">
              Browse all e-books →
            </a>
          </aside>
        </div>
      </section>

      {/* LEARNING BENEFITS */}
      <section className="ebook-practice">
        <div className="ebook-container">
          <div className="ebook-centered-heading">
            <span className="ebook-eyebrow">
              BUILD UNDERSTANDING AT YOUR PACE
            </span>
            <h2>Made for learning through practice</h2>
            <p>
              Keep your learning focused with a mix of plain-language
              explanations, practical context and opportunities to apply
              each idea.
            </p>
          </div>

          <div className="ebook-practice-grid">
            <article className="ebook-practice-card">
              <div className="ebook-practice-icon">01</div>
              <h3>Start with the foundations</h3>
              <p>
                Build a clear mental model of the field before moving into
                more involved topics.
              </p>
            </article>

            <article className="ebook-practice-card">
              <div className="ebook-practice-icon">02</div>
              <h3>Connect ideas to tasks</h3>
              <p>
                Relate key concepts to common workflows, decisions and
                workplace situations.
              </p>
            </article>

            <article className="ebook-practice-card">
              <div className="ebook-practice-icon">03</div>
              <h3>Review and reflect</h3>
              <p>
                Use prompts to check understanding and identify the areas
                you want to explore next.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="ebook-faq" id="ebook-faq">
        <div className="ebook-container">
          <div className="ebook-centered-heading">
            <span className="ebook-eyebrow">HELPFUL DETAILS</span>
            <h2>Frequently asked questions</h2>
          </div>

          <div className="ebook-faq-list">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq.includes(index);

              return (
                <article className="ebook-faq-item" key={faq.question}>
                  <button
                    className="ebook-faq-question"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <span className={`ebook-faq-arrow ${isOpen ? "open" : ""}`}>
                      {isOpen ? "▾" : "▸"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="ebook-faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
