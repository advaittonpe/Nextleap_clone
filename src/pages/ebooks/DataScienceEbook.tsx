
import { useRegion } from "../../context/RegionContext";
import "./DataScienceEbook.css";
import Footer from "../home/components/Footer";

const chapters = [
  {
    number: "01",
    title: "Ask a useful question",
    description:
      "Frame a problem, define what success means and identify the data that could help answer it.",
  },
  {
    number: "02",
    title: "Prepare and explore data",
    description:
      "Review data types, quality checks, exploratory analysis and ways to spot patterns worth investigating.",
  },
  {
    number: "03",
    title: "Statistics and modelling",
    description:
      "Understand essential statistical ideas and how predictive models are selected, trained and assessed.",
  },
  {
    number: "04",
    title: "Evaluate with care",
    description:
      "Consider validation, bias, limitations and whether a model’s results are useful in the real context.",
  },
  {
    number: "05",
    title: "Explain the outcome",
    description:
      "Translate findings into clear communication, visual stories and responsible recommendations.",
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

export default function DataScienceEbook() {
  const { region, config } = useRegion();

  const prices = {
    uk: "50",
    in: "2,499",
    us: "65",
    au: "95",
  };

  const price = prices[region];
  const currency = config.currencySymbol;

  const enquire = () => {
    window.location.href =
      `mailto:${config.email}?subject=${encodeURIComponent(
        "Enquiry about Data Science E-book"
      )}&body=${encodeURIComponent(
        `Hello NextLeap Team,\n\nI would like to know more about the Data Science E-book.\nRegion: ${config.name}\nIndicative price: ${currency}${price}\n\nPlease share the availability and purchase details.`
      )}`;
  };

  return (
    <main className="dse-page">
      {/* HERO */}
      <section className="dse-hero">
        <div className="dse-container">
          <div className="dse-breadcrumb">
            <a href={`/${region}`}>Home</a>
            <span>/</span>
            <a href={`/${region}/ebooks`}>E-books</a>
            <span>/</span>
            <span>Data Science</span>
          </div>

          <div className="dse-hero-content">
            <div className="dse-hero-copy">
              <span className="dse-eyebrow">
                NEXTLEAP PRACTICAL WORKBOOK
              </span>

              <h1>Turn data questions into useful evidence</h1>

              <p>
                A practical introduction to the data science workflow,
                from framing a question and preparing data to exploring
                patterns and communicating findings.
              </p>

              <div className="dse-hero-actions">
                <button onClick={enquire}>
                  Ask about this e-book <span>→</span>
                </button>
                <a href="#dse-chapters">See what’s inside</a>
              </div>

              <small>
                A self-paced digital learning resource · {config.name} pricing shown
              </small>
            </div>

            <div className="dse-book-area">
              <div className="dse-book dse-book-back">
                <span>NEXTLEAP EDUCATION</span>
                <h3>WORKBOOK</h3>
                <p>Practical learning guide</p>
              </div>

              <div className="dse-book dse-book-front">
                <span>NEXTLEAP EDUCATION · FIELD GUIDE</span>
                <h2>DATA<br />SCIENCE</h2>
                <p>Concepts, examples and practice prompts</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTERS AND ENQUIRY */}
      <section className="dse-chapters-section" id="dse-chapters">
        <div className="dse-container dse-chapters-layout">
          <div className="dse-chapters-left">
            <span className="dse-eyebrow">
              A STRUCTURED LEARNING COMPANION
            </span>
            <h2>What you’ll explore</h2>
            <p className="dse-section-description">
              Use the chapters as a guided path: learn a concept, connect
              it to a realistic task, then check your understanding with practice.
            </p>

            <div className="dse-chapter-list">
              {chapters.map((chapter) => (
                <article className="dse-chapter-card" key={chapter.number}>
                  <span className="dse-chapter-number">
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

          <aside className="dse-enquiry-card">
            <span className="dse-eyebrow">DIGITAL LEARNING RESOURCE</span>
            <h3>Data Science E-book</h3>
            <p>
              Independent study material for learners who want a practical
              introduction and a place to work through ideas.
            </p>

            <div className="dse-price">
              {currency}{price}
            </div>

            <small>
              Indicative regional price · confirm format and delivery with our team
            </small>

            <button onClick={enquire} className="dse-enquire-button">
              Enquire about this e-book
            </button>

            <div className="dse-notice">
              This website does not process e-book payments or deliver
              downloads yet. Contact us to confirm availability, file
              format and purchase steps.
            </div>

            <ul className="dse-check-list">
              <li>Clear, self-paced chapter sequence</li>
              <li>Practical examples and reflection prompts</li>
              <li>Designed to complement guided learning</li>
            </ul>

            <a className="dse-browse-link" href={`/${region}/ebooks`}>
              Browse all e-books →
            </a>
          </aside>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="dse-benefits-section">
        <div className="dse-container">
          <div className="dse-section-heading">
            <span className="dse-eyebrow">
              BUILD UNDERSTANDING AT YOUR PACE
            </span>
            <h2>Made for learning through practice</h2>
            <p>
              Keep your learning focused with a mix of plain-language
              explanations, practical context and opportunities to apply each idea.
            </p>
          </div>

          <div className="dse-benefits-grid">
            {benefits.map((benefit) => (
              <article className="dse-benefit-card" key={benefit.title}>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="dse-faq-section">
        <div className="dse-faq-container">
          <div className="dse-section-heading">
            <span className="dse-eyebrow">HELPFUL DETAILS</span>
            <h2>Frequently asked questions</h2>
          </div>

          <div className="dse-faq-list">
            {faqs.map((faq) => (
              <details key={faq.question} className="dse-faq-item">
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
