
import { useRegion } from "../../context/RegionContext";
import "./GenerativeAIEbook.css";
import Footer from "../home/components/Footer";

const chapters = [
  {
    number: "01",
    title: "Understanding Generative AI",
    description:
      "Explore what generative AI is, how it works and where it is used across different industries.",
  },
  {
    number: "02",
    title: "Working with Large Language Models",
    description:
      "Understand language models, tokens, prompts and how AI systems generate useful responses.",
  },
  {
    number: "03",
    title: "Prompt Engineering",
    description:
      "Learn how to structure effective prompts, provide context and improve the quality of AI outputs.",
  },
  {
    number: "04",
    title: "Building AI-powered applications",
    description:
      "Explore practical AI workflows, integrations and ways to bring generative AI into applications.",
  },
  {
    number: "05",
    title: "Responsible AI and the future",
    description:
      "Understand limitations, hallucinations, privacy, bias and responsible use of generative AI.",
  },
];

const benefits = [
  {
    title: "Understand the foundations",
    description:
      "Build a strong understanding of generative AI concepts, models and their practical applications.",
  },
  {
    title: "Learn through examples",
    description:
      "Connect AI concepts to real-world workflows, tools and everyday business scenarios.",
  },
  {
    title: "Explore responsible AI",
    description:
      "Recognise AI limitations and learn to evaluate outputs with a responsible approach.",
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

export default function GenerativeAIEbook() {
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
        "Enquiry about Generative AI E-book"
      )}&body=${encodeURIComponent(
        `Hello NextLeap Team,\n\nI would like to know more about the Generative AI E-book.\nRegion: ${config.name}\nIndicative price: ${currency}${price}\n\nPlease share the availability and purchase details.`
      )}`;
  };

  return (
    <main className="gae-page">
      {/* HERO */}
      <section className="gae-hero">
        <div className="gae-container">
          <div className="gae-breadcrumb">
            <a href={`/${region}`}>Home</a>
            <span>/</span>
            <a href={`/${region}/ebooks`}>E-books</a>
            <span>/</span>
            <span>Generative AI</span>
          </div>

          <div className="gae-hero-content">
            <div className="gae-hero-copy">
              <span className="gae-eyebrow">
                NEXTLEAP PRACTICAL WORKBOOK
              </span>

              <h1>Explore the possibilities of Generative AI</h1>

              <p>
                A practical introduction to generative AI, from understanding
                language models and prompt engineering to building AI-powered
                applications and exploring responsible AI.
              </p>

              <div className="gae-hero-actions">
                <button onClick={enquire}>
                  Ask about this e-book <span>→</span>
                </button>
                <a href="#gae-chapters">See what’s inside</a>
              </div>

              <small>
                A self-paced digital learning resource · {config.name} pricing shown
              </small>
            </div>

            <div className="gae-book-area">
              <div className="gae-book gae-book-back">
                <span>NEXTLEAP EDUCATION</span>
                <h3>AI WORKBOOK</h3>
                <p>Practical learning guide</p>
              </div>

              <div className="gae-book gae-book-front">
                <span>NEXTLEAP EDUCATION · FIELD GUIDE</span>
                <h2>GENERATIVE<br />AI</h2>
                <p>Concepts, prompts and practical applications</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTERS AND ENQUIRY */}
      <section className="gae-chapters-section" id="gae-chapters">
        <div className="gae-container gae-chapters-layout">
          <div className="gae-chapters-left">
            <span className="gae-eyebrow">
              A STRUCTURED LEARNING COMPANION
            </span>

            <h2>What you’ll explore</h2>

            <p className="gae-section-description">
              Use the chapters as a guided path: understand a concept,
              connect it to a practical application, then reflect on what
              you have learned.
            </p>

            <div className="gae-chapter-list">
              {chapters.map((chapter) => (
                <article className="gae-chapter-card" key={chapter.number}>
                  <span className="gae-chapter-number">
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

          <aside className="gae-enquiry-card">
            <span className="gae-eyebrow">DIGITAL LEARNING RESOURCE</span>

            <h3>Generative AI E-book</h3>

            <p>
              Independent study material for learners who want to understand
              generative AI and explore its practical applications.
            </p>

            <div className="gae-price">
              {currency}{price}
            </div>

            <small>
              Indicative regional price · confirm format and delivery with our team
            </small>

            <button onClick={enquire} className="gae-enquire-button">
              Enquire about this e-book
            </button>

            <div className="gae-notice">
              This website does not process e-book payments or deliver
              downloads yet. Contact us to confirm availability, file
              format and purchase steps.
            </div>

            <ul className="gae-check-list">
              <li>Clear, self-paced chapter sequence</li>
              <li>Practical examples and reflection prompts</li>
              <li>Designed to complement guided learning</li>
            </ul>

            <a className="gae-browse-link" href={`/${region}/ebooks`}>
              Browse all e-books →
            </a>
          </aside>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="gae-benefits-section">
        <div className="gae-container">
          <div className="gae-section-heading">
            <span className="gae-eyebrow">
              BUILD UNDERSTANDING AT YOUR PACE
            </span>

            <h2>Made for learning through practice</h2>

            <p>
              Develop your understanding with plain-language explanations,
              practical examples and opportunities to explore AI concepts.
            </p>
          </div>

          <div className="gae-benefits-grid">
            {benefits.map((benefit) => (
              <article className="gae-benefit-card" key={benefit.title}>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="gae-faq-section">
        <div className="gae-faq-container">
          <div className="gae-section-heading">
            <span className="gae-eyebrow">HELPFUL DETAILS</span>
            <h2>Frequently asked questions</h2>
          </div>

          <div className="gae-faq-list">
            {faqs.map((faq) => (
              <details className="gae-faq-item" key={faq.question}>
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
