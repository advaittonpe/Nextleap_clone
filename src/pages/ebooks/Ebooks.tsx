
import { useState } from "react";
import type { FormEvent } from "react";
import { useLocation, Link } from "react-router-dom";
import "./Ebooks.css";
import Footer from "../home/components/Footer";

const books = [
  {
    id: "data-analytics",
    title: "Data Analytics",
    cover: "analytics",
    description:
      "Practise Excel, SQL, Power BI, Tableau and Python through structured exercises linked to common analytics tasks.",
    topics: "Excel · SQL · dashboards · Python",
  },
  {
    id: "cyber-security",
    title: "Cyber Security",
    cover: "cyber",
    description:
      "Explore core security concepts, common threats and ways to think about protecting systems and information.",
    topics: "Security principles · threat awareness · response",
  },
  {
    id: "data-science",
    title: "Data Science",
    cover: "science",
    description:
      "Follow the data science workflow from a useful question through analysis, modelling and communication.",
    topics: "Data preparation · modelling · evaluation",
  },
  {
    id: "generative-ai",
    title: "Generative AI",
    cover: "ai",
    description:
      "Get grounded in language models, prompt design, real-world uses and responsible AI adoption.",
    topics: "LLMs · prompts · responsible use",
  },
];

const regionalPricing: Record<
  string,
  { symbol: string; price: string; bundle: string }
> = {
  uk: { symbol: "£", price: "50", bundle: "150" },
  in: { symbol: "₹", price: "5,000", bundle: "15,000" },
  us: { symbol: "$", price: "65", bundle: "195" },
  au: { symbol: "A$", price: "95", bundle: "285" },
};

const benefits = [
  {
    title: "Clear topic structure",
    description:
      "Move through the subject in a sequence that starts with core ideas and builds toward application.",
  },
  {
    title: "Practical context",
    description:
      "Connect new terms and concepts with common work tasks and realistic examples.",
  },
  {
    title: "Flexible pace",
    description:
      "Study when it suits you, revisit sections and use prompts to plan what to learn next.",
  },
];

const learningSteps = [
  {
    title: "1. Choose your focus",
    description:
      "Start with the subject that matches your current goal: analytics, data science, generative AI or cyber security.",
  },
  {
    title: "2. Work through the practice",
    description:
      "Use the assignments and exercises described for the title to apply the ideas as you learn.",
  },
  {
    title: "3. Decide on a next step",
    description:
      "Use the title page to review its topics, then ask the team about current contents or related learning options.",
  },
];

const selectionPoints = [
  {
    title: "Topics covered",
    description:
      "Compare the subject areas and tools listed on the title page with the skills you want to practise.",
  },
  {
    title: "Practice format",
    description:
      "Check the examples, exercises and assignments described for that specific title.",
  },
  {
    title: "Current price and delivery",
    description:
      "Prices are regional and indicative. Contact the team to confirm the current fee, taxes and fulfilment details.",
  },
];

const faqs = [
  {
    question: "Are these e-books full courses?",
    answer:
      "No. They are independent study resources, not live courses. Check each title’s details and ask us about current contents and delivery before purchasing.",
  },
  {
    question: "How are prices shown?",
    answer:
      "The displayed prices use the region selected in the site header and are indicative. Contact us to confirm the final price, taxes and fulfilment details.",
  },
  {
    question: "Does the bundle include Data Analytics?",
    answer:
      "The proposed bundle includes Data Analytics as well as the three detailed titles on this collection page. Contact us to confirm the current bundle contents and availability.",
  },
  {
    question: "Can I get a preview?",
    answer:
      "Ask the team whether a preview or sample chapter is currently available for the title you’re considering.",
  },
];

function SectionHeading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <div className="ebooks-section-heading">
      <span>{label}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

export default function Ebooks() {
  const location = useLocation();

  // Get region from URL: /uk/ebooks, /in/ebooks, etc.
  const region =
    location.pathname.split("/")[1]?.toLowerCase() || "uk";

  const pricing = regionalPricing[region] || regionalPricing.uk;

  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // E-book popup state
  const [selectedBook, setSelectedBook] = useState<
    (typeof books)[number] | null
  >(null);

  // Form state
  const [leadName, setLeadName] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadPhone, setLeadPhone] = useState("");

  // Validation state
  const [leadErrors, setLeadErrors] = useState({
    name: "",
    email: "",
    phone: "",
  });

  // API submission state
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const enquiryLink =
    "mailto:support@nextleapeducation.com?subject=E-book%20Enquiry";

  // Open popup for selected book
  const openEbookPopup = (book: (typeof books)[number]) => {
    setSelectedBook(book);
    setLeadName("");
    setLeadEmail("");
    setLeadPhone("");

    setLeadErrors({
      name: "",
      email: "",
      phone: "",
    });

    setLeadSubmitted(false);
    setIsSubmitting(false);
    setSubmitError("");
  };

  // Close popup
  const closeEbookPopup = () => {
    setSelectedBook(null);
    setSubmitError("");
  };

  // Handle form submission and send data to backend
  const handleLeadSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const errors = {
      name: "",
      email: "",
      phone: "",
    };

    // Name validation
    if (!leadName.trim() || leadName.trim().length < 2) {
      errors.name = "Please enter your full name.";
    }

    // Email validation
    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(leadEmail.trim())
    ) {
      errors.email = "Please enter a valid email address.";
    }

    // Phone validation
    const phoneDigits = leadPhone.replace(/\D/g, "");

    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      errors.phone = "Please enter a valid phone number.";
    }

    setLeadErrors(errors);

    if (errors.name || errors.email || errors.phone) {
      return;
    }

    if (!selectedBook) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/ebook-enquiries",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            fullName: leadName.trim(),
            email: leadEmail.trim(),
            phone: leadPhone.trim(),
            ebookSlug: selectedBook.id,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to submit your enquiry."
        );
      }

      // Show success only after backend confirms submission
      setLeadSubmitted(true);
    } catch (error) {
      console.error("Enquiry submission failed:", error);

      setSubmitError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <main className="ebooks-page">

        {/* HERO SECTION */}
        <section className="ebooks-hero">
          <div className="ebooks-hero-container">
            <div className="ebooks-breadcrumb">
              <Link to={`/${region}`}>Home</Link>
              <span>/</span>
              <span>E-books</span>
            </div>

            <div className="ebooks-hero-grid">
              <div className="ebooks-hero-content">
                <span className="ebooks-eyebrow">
                  LEARN BY DOING · NEXTLEAP WORKBOOKS
                </span>

                <h1>
                  Make your next
                  <br />
                  learning step
                  <br />
                  practical
                </h1>

                <p>
                  Explore focused study guides in data, artificial
                  intelligence and cyber security. Each e-book is designed
                  to help you understand key ideas and connect them to
                  realistic tasks.
                </p>

                <div className="ebooks-hero-actions">
                  <a
                    href="#ebook-collection"
                    className="ebooks-primary-btn"
                  >
                    Explore the collection <span>→</span>
                  </a>

                  <a
                    href={enquiryLink}
                    className="ebooks-secondary-btn"
                  >
                    Ask about the collection
                  </a>
                </div>

                <div className="ebooks-hero-note">
                  Individual e-books from {pricing.symbol}
                  {pricing.price} · {region.toUpperCase()} regional pricing
                </div>
              </div>

              <div className="ebooks-hero-art">
                <div className="ebooks-book ebooks-book-back">
                  <span>NEXTLEAP WORKBOOK</span>
                  <strong>
                    CREATIVE
                    <br />
                    THINKING
                  </strong>
                  <small>Learn · Practise · Apply</small>
                </div>

                <div className="ebooks-book ebooks-book-front">
                  <span>NEXTLEAP EDUCATION · FIELD GUIDE</span>
                  <strong>
                    DATA
                    <br />
                    SCIENCE
                  </strong>
                  <small>Concepts · examples · practice</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* COLLECTION SECTION */}
        <section
          className="ebooks-collection"
          id="ebook-collection"
        >
          <div className="ebooks-container">
            <SectionHeading
              label="THE COLLECTION"
              title="Choose a topic to explore"
              description="Start with a single subject area and build confidence through structured explanations and practical prompts."
            />

            <div className="ebooks-book-grid">
              {books.map((book) => (
                <article className="ebooks-card" key={book.id}>
                  <div className="ebooks-card-heading">
                    <div
                      className={`ebooks-mini-cover cover-${book.cover}`}
                    >
                      <span>NEXTLEAP</span>

                      <strong>
                        {book.title.split(" ").map((word) => (
                          <span key={word}>{word}</span>
                        ))}
                      </strong>

                      <small>Field guide</small>
                    </div>

                    <div className="ebooks-card-title">
                      <span>Digital study guide</span>
                      <h3>{book.title}</h3>
                    </div>
                  </div>

                  <p className="ebooks-card-description">
                    {book.description}
                  </p>

                  <p className="ebooks-card-topics">
                    {book.topics}
                  </p>

                  <div className="ebooks-card-divider" />

                  <div className="ebooks-card-price-row">
                    <div>
                      <strong>
                        {pricing.symbol}
                        {pricing.price}
                      </strong>
                      <span>Indicative regional price</span>
                    </div>

                    <Link
                      to={`/${region}/ebooks/${book.id}`}
                      className="ebooks-details-link"
                    >
                      View details →
                    </Link>
                  </div>

                  <button
                    type="button"
                    className="ebooks-card-button"
                    onClick={() => openEbookPopup(book)}
                  >
                    Get this e-book
                  </button>
                </article>
              ))}
            </div>

            {/* BUNDLE BANNER */}
            <div className="ebooks-bundle">
              <div className="ebooks-bundle-content">
                <h3>Prefer a broader learning path?</h3>

                <p>
                  Ask our team about the collection bundle, including Data
                  Analytics, Data Science, Generative AI and Cyber Security.
                  We’ll confirm contents, delivery and current availability.
                </p>
              </div>

              <div className="ebooks-bundle-action">
                <span className="ebooks-old-price">
                  {pricing.symbol}
                  {Number(pricing.price.replace(",", "")) * 4}
                </span>

                <strong>
                  {pricing.symbol}
                  {pricing.bundle}
                </strong>

                <a href={enquiryLink}>Enquire about bundle</a>
              </div>
            </div>
          </div>
        </section>

        {/* BENEFITS SECTION */}
        <section className="ebooks-benefits">
          <div className="ebooks-container">
            <SectionHeading
              label="DESIGNED FOR INDEPENDENT STUDY"
              title="Small steps make learning stick"
              description="Use a guide alongside your current study, as a refresher, or to decide which topic you want to explore in more depth."
            />

            <div className="ebooks-info-grid">
              {benefits.map((item) => (
                <article
                  className="ebooks-info-card"
                  key={item.title}
                >
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* LEARNING PATH SECTION */}
        <section className="ebooks-learning">
          <div className="ebooks-container">
            <SectionHeading
              label="A SIMPLE LEARNING PATH"
              title="Turn a topic into a study routine"
              description="Choose one subject, give yourself time to practise, and use the e-book details to plan what to work through next."
            />

            <div className="ebooks-info-grid">
              {learningSteps.map((item) => (
                <article
                  className="ebooks-info-card"
                  key={item.title}
                >
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SELECTION GUIDE */}
        <section className="ebooks-selection">
          <div className="ebooks-container">
            <SectionHeading
              label="CHOOSE WITH CONFIDENCE"
              title="What to check before you select a title"
              description="Each book covers a different subject, so review the individual page for the details that matter to your study plan."
            />

            <div className="ebooks-info-grid">
              {selectionPoints.map((item) => (
                <article
                  className="ebooks-info-card"
                  key={item.title}
                >
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="ebooks-faq">
          <div className="ebooks-faq-container">
            <SectionHeading
              label="BEFORE YOU CHOOSE"
              title="Frequently asked questions"
              description=""
            />

            <div className="ebooks-faq-list">
              {faqs.map((faq, index) => {
                const isOpen = activeFaq === index;

                return (
                  <article
                    className={`ebooks-faq-item ${
                      isOpen ? "open" : ""
                    }`}
                    key={faq.question}
                  >
                    <button
                      type="button"
                      className="ebooks-faq-question"
                      onClick={() =>
                        setActiveFaq(isOpen ? null : index)
                      }
                      aria-expanded={isOpen}
                    >
                      <span className="ebooks-faq-arrow">
                        {isOpen ? "▼" : "▶"}
                      </span>

                      {faq.question}
                    </button>

                    {isOpen && (
                      <div className="ebooks-faq-answer">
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

      {/* =====================================
          E-BOOK ENQUIRY POPUP
      ===================================== */}

      {selectedBook && (
        <div
          className="ebook-modal-overlay"
          onClick={closeEbookPopup}
        >
          <div
            className="ebook-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ebook-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            {/* CLOSE BUTTON */}
            <button
              type="button"
              className="ebook-modal-close"
              onClick={closeEbookPopup}
              aria-label="Close popup"
            >
              ×
            </button>

            {/* LEFT PURPLE PANEL */}
            <div className="ebook-modal-left">
              <span className="ebook-modal-brand">
                NextLeap Education
              </span>

              <div className="ebook-modal-left-content">
                <h2>Take the next step with us</h2>

                <ul>
                  <li>
                    <span>✓</span>
                    Takes under a minute
                  </li>

                  <li>
                    <span>✓</span>
                    Only the basics, no payment here
                  </li>

                  <li>
                    <span>✓</span>
                    A team member gets back to you
                  </li>
                </ul>
              </div>

              <div className="ebook-modal-circle ebook-modal-circle-one" />
              <div className="ebook-modal-circle ebook-modal-circle-two" />
            </div>

            {/* RIGHT FORM PANEL */}
            <div className="ebook-modal-right">
              {!leadSubmitted ? (
                <>
                  <h2 id="ebook-modal-title">
                    Get this e-book
                  </h2>

                  <p className="ebook-modal-description">
                    Tell us where to reach you and we’ll share the
                    contents, format, price and how to get it.
                  </p>

                  <div className="ebook-modal-selected-book">
                    E-book:{" "}
                    <strong>{selectedBook.title} E-book</strong>
                  </div>

                  <div className="ebook-modal-skill-kit">
                    <strong>You get the free Skill Kit:</strong>{" "}
                    a short guide that shows everything inside this
                    e-book (modules, skills, tools, quick-reference
                    examples and a study plan). It opens in a new tab
                    and is also emailed to you.
                  </div>

                  <form
                    className="ebook-modal-form"
                    onSubmit={handleLeadSubmit}
                    noValidate
                  >
                    {/* FULL NAME */}
                    <div className="ebook-modal-field">
                      <label htmlFor="ebook-lead-name">
                        Full name
                      </label>

                      <input
                        id="ebook-lead-name"
                        type="text"
                        placeholder="Your name"
                        value={leadName}
                        autoComplete="name"
                        onChange={(event) => {
                          setLeadName(event.target.value);

                          setLeadErrors((previous) => ({
                            ...previous,
                            name: "",
                          }));
                        }}
                      />

                      {leadErrors.name && (
                        <span className="ebook-modal-error">
                          {leadErrors.name}
                        </span>
                      )}
                    </div>

                    {/* EMAIL */}
                    <div className="ebook-modal-field">
                      <label htmlFor="ebook-lead-email">
                        Email address
                      </label>

                      <input
                        id="ebook-lead-email"
                        type="email"
                        placeholder="you@example.com"
                        value={leadEmail}
                        autoComplete="email"
                        onChange={(event) => {
                          setLeadEmail(event.target.value);

                          setLeadErrors((previous) => ({
                            ...previous,
                            email: "",
                          }));
                        }}
                      />

                      {leadErrors.email && (
                        <span className="ebook-modal-error">
                          {leadErrors.email}
                        </span>
                      )}
                    </div>

                    {/* PHONE */}
                    <div className="ebook-modal-field">
                      <label htmlFor="ebook-lead-phone">
                        Phone / WhatsApp number
                      </label>

                      <input
                        id="ebook-lead-phone"
                        type="tel"
                        placeholder="07123 456789"
                        value={leadPhone}
                        autoComplete="tel"
                        onChange={(event) => {
                          setLeadPhone(event.target.value);

                          setLeadErrors((previous) => ({
                            ...previous,
                            phone: "",
                          }));
                        }}
                      />

                      {leadErrors.phone && (
                        <span className="ebook-modal-error">
                          {leadErrors.phone}
                        </span>
                      )}
                    </div>

                    {/* API ERROR MESSAGE */}
                    {submitError && (
                      <p className="ebook-modal-error">
                        {submitError}
                      </p>
                    )}

                    {/* SUBMIT */}
                    <button
                      type="submit"
                      className="ebook-modal-submit"
                      disabled={isSubmitting}
                    >
                      {isSubmitting
                        ? "Submitting..."
                        : "Send my details"}
                    </button>
                  </form>

                  <p className="ebook-modal-consent">
                    By submitting, you agree that NextLeap Education
                    may contact you about your enquiry.
                  </p>
                </>
              ) : (
                /* SUCCESS MESSAGE */
                <div className="ebook-modal-success">
                  <div className="ebook-modal-success-icon">
                    ✓
                  </div>

                  <h2>Thank you!</h2>

                  <p>
                    Your enquiry for the {selectedBook.title} E-book
                    has been submitted successfully!
                  </p>

                  <button
                    type="button"
                    className="ebook-modal-submit"
                    onClick={closeEbookPopup}
                  >
                    Close
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
