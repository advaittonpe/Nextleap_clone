
import { useState } from "react";
import "./Classes1To10.css";

const classLevels = [
  {
    title: "Classes 1–3",
    heading: "Build early confidence",
    description:
      "Use stories, pictures and short activities to practise reading, new words, simple sentences and foundational science ideas.",
    tags: ["Reading", "New words", "Simple sentences", "Science basics"],
  },
  {
    title: "Classes 4–5",
    heading: "Strengthen primary skills",
    description:
      "Connect English grammar, comprehension and writing with school topics, and explore science through explanations and simple examples.",
    tags: ["Grammar", "Comprehension", "Writing", "Science examples"],
  },
  {
    title: "Classes 6–8",
    heading: "Make middle-school concepts clear",
    description:
      "Work through subject vocabulary, core science topics, structured answers and regular practice at a steady pace.",
    tags: ["Subject vocabulary", "Core science", "Structured answers", "Regular practice"],
  },
  {
    title: "Classes 9–10",
    heading: "Prepare for assessments",
    description:
      "Review Physics, Chemistry and Biology concepts alongside English literature, grammar and writing skills.",
    tags: ["Physics", "Chemistry", "Biology", "English literature"],
  },
];

const steps = [
  {
    title: "Share the school context",
    description:
      "Tell us the class, board, subject and what the student is working on now.",
  },
  {
    title: "Discuss tutor and format",
    description:
      "Ask about group size, lesson length, timetable and tutor experience for the year level.",
  },
  {
    title: "Book a free demo",
    description:
      "Contact the team to check current availability and choose a suitable time.",
  },
  {
    title: "Review progress together",
    description:
      "Agree how learning goals, practice and parent updates will be handled.",
  },
];

const faqs = [
  {
    question: "Which classes are supported?",
    answer:
      "We support students from Class 1 to Class 10. Learning activities and lesson plans are adapted to the student's class level and current learning needs.",
  },
  {
    question: "Which boards do you teach?",
    answer:
      "We can discuss CBSE, ICSE and State Board requirements. Please share the student's board and syllabus when booking a demo.",
  },
  {
    question: "Which subjects are available?",
    answer:
      "The current focus is English and Science. Science support can include Physics, Chemistry and Biology topics for higher classes.",
  },
  {
    question: "Can we try a demo first?",
    answer:
      "Yes. You can request a free demo class so that you can discuss the student's learning needs and understand the teaching format before deciding.",
  },
  {
    question: "How much does tuition cost?",
    answer:
      "Fees depend on class level, subject, group size and lesson format. Contact the team to confirm current pricing and availability.",
  },
];

const initialFormData = {
  parentName: "",
  email: "",
  phone: "",
  childClass: "",
  board: "CBSE",
  subject: "Science",
};

export default function Classes1To10() {
  const [formData, setFormData] = useState(initialFormData);

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const updateField = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setErrorMessage("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/demo-bookings",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to submit your request. Please try again."
        );
      }

      setSubmitted(true);
      setFormData(initialFormData);
    } catch (error) {
      console.error("Demo booking submission error:", error);

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again later."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleNewRequest = () => {
    setSubmitted(false);
    setErrorMessage("");
    setFormData(initialFormData);
  };

  return (
    <main className="classes-page">
      {/* HERO */}
      <section className="classes-hero">
        <div className="classes-container classes-hero-grid">
          <div className="classes-hero-copy">
            <div className="classes-breadcrumb">
              <a href="/in">Home</a>
              <span>/</span>
              <span>India school tuition</span>
            </div>

            <h1>
              Science and English tuition that meets students where they are
            </h1>

            <p className="classes-hero-description">
              Give your child a supportive place to ask questions,
              practise core skills and work through school topics at a
              pace that makes sense to them.
            </p>

            <div className="classes-pills">
              <span>Live online</span>
              <span>Classes 1–10</span>
              <span>CBSE, ICSE &amp; state boards</span>
              <span>Free demo available</span>
            </div>

            <div className="classes-hero-links">
              <a href="#class-levels">See support by class</a>
              <a href="#demo-form">Talk to the team</a>
            </div>
          </div>

          {/* DEMO FORM */}
          <div className="demo-card" id="demo-form">
            {submitted ? (
              <div className="demo-success">
                <div className="demo-success-icon">✓</div>

                <h2>Thank you!</h2>

                <p>
                  Your free demo class request has been submitted
                  successfully. Our team will be in touch with you soon.
                </p>

                <button type="button" onClick={handleNewRequest}>
                  Submit another request
                </button>
              </div>
            ) : (
              <>
                <h2>Book a free demo class</h2>

                <p className="demo-card-description">
                  Tell us a little about your child. The team will call
                  to confirm availability and a suitable time.
                </p>

                <form onSubmit={handleSubmit}>
                  <label htmlFor="parentName">Parent’s name</label>

                  <input
                    id="parentName"
                    name="parentName"
                    type="text"
                    placeholder="Your name"
                    value={formData.parentName}
                    onChange={updateField}
                    required
                  />

                  <label htmlFor="demoEmail">Email</label>

                  <input
                    id="demoEmail"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={updateField}
                    required
                  />

                  <label htmlFor="demoPhone">Mobile number</label>

                  <div className="phone-field">
                    <span>+91</span>

                    <input
                      id="demoPhone"
                      name="phone"
                      type="tel"
                      placeholder="10-digit number"
                      pattern="[0-9]{10}"
                      maxLength={10}
                      value={formData.phone}
                      onChange={updateField}
                      required
                    />
                  </div>

                  <div className="demo-form-row">
                    <div>
                      <label htmlFor="childClass">Child’s class</label>

                      <select
                        id="childClass"
                        name="childClass"
                        value={formData.childClass}
                        onChange={updateField}
                        required
                      >
                        <option value="">Select</option>

                        {Array.from({ length: 10 }, (_, i) => (
                          <option key={i + 1} value={`Class ${i + 1}`}>
                            Class {i + 1}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="board">Board</label>

                      <select
                        id="board"
                        name="board"
                        value={formData.board}
                        onChange={updateField}
                      >
                        <option>CBSE</option>
                        <option>ICSE</option>
                        <option>State Board</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  <label htmlFor="subject">Subject</label>

                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={updateField}
                  >
                    <option>Science</option>
                    <option>English</option>
                    <option>Both Science and English</option>
                  </select>

                  {errorMessage && (
                    <p
                      role="alert"
                      style={{
                        color: "#d93025",
                        fontSize: "14px",
                        marginTop: "10px",
                      }}
                    >
                      {errorMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="demo-submit"
                    disabled={submitting}
                  >
                    {submitting ? "Submitting..." : "Book free demo"}
                  </button>

                  <p className="demo-note">
                    No payment needed to enquire.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      {/* CLASS LEVELS */}
      <section className="class-levels-section" id="class-levels">
        <div className="classes-container">
          <div className="section-intro">
            <h2>Support from early primary to board-exam years</h2>

            <p>
              Learning needs shift as children grow. Choose a stage to
              start the conversation, then confirm the exact syllabus
              and topics with the tutor.
            </p>
          </div>

          <div className="class-level-grid">
            {classLevels.map((level) => (
              <article className="class-level-card" key={level.title}>
                <h3>{level.title}</h3>
                <h4>{level.heading}</h4>
                <p>{level.description}</p>

                <div className="class-tags">
                  {level.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SUBJECTS */}
      <section className="subjects-section">
        <div className="classes-container">
          <div className="section-intro">
            <h2>Understand the lesson, then practise it</h2>

            <p>
              Two focus subjects, each built around explanation first
              and practice second.
            </p>
          </div>

          <div className="subjects-grid">
            <article className="subject-card science-card">
              <h3>Science</h3>

              <p>
                Build understanding of school-level science topics
                through clear explanations, diagrams, vocabulary and
                practice questions.
              </p>

              <ul>
                <li>Clear explanations of core topics</li>
                <li>Diagrams and key vocabulary</li>
                <li>Practice questions after each idea</li>
                <li>Physics, Chemistry and Biology in Classes 9–10</li>
              </ul>
            </article>

            <article className="subject-card english-card">
              <h3>English</h3>

              <p>
                Practise reading comprehension, grammar, vocabulary,
                writing structure and age-appropriate communication.
              </p>

              <ul>
                <li>Reading comprehension</li>
                <li>Grammar and vocabulary</li>
                <li>Writing structure</li>
                <li>Literature in Classes 9–10</li>
              </ul>
            </article>
          </div>

          <div className="boards-strip">
            <strong>Boards</strong>
            <span>CBSE</span>
            <span>ICSE</span>
            <span>State boards</span>

            <p>
              Confirm the syllabus and current tutor availability
              before booking.
            </p>
          </div>
        </div>
      </section>

      {/* FOUR STEPS */}
      <section className="steps-section">
        <div className="classes-container">
          <h2>Getting started takes four steps</h2>

          <p className="steps-subtitle">
            From the first message to regular progress check-ins.
          </p>

          <div className="steps-grid">
            {steps.map((step, index) => (
              <article className="step-item" key={step.title}>
                <div className="step-number">{index + 1}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PARENT SUPPORT AND FEES */}
      <section className="parent-info-section">
        <div className="classes-container parent-info-grid">
          <article className="parent-info-card">
            <h2>Stay connected with your child’s learning</h2>

            <p>
              Before lessons begin, agree on how learning goals and
              progress will be discussed. Ask which parent updates,
              attendance information or tutor check-ins are currently
              available for the class format you choose.
            </p>

            <a href="/in/contact-us">Ask about parent updates</a>
          </article>

          <article className="parent-info-card">
            <h2>Confirm the current fee for your child’s class</h2>

            <p>
              Fees can depend on the factors below. Ask for the current
              price, class size and what is included before you decide.
            </p>

            <div className="fee-tags">
              <span>Class level</span>
              <span>Subject</span>
              <span>Group size</span>
              <span>Lesson format</span>
              <span>Timetable</span>
            </div>

            <a href="/in/contact-us">Ask about fees</a>
          </article>
        </div>
      </section>

      {/* FAQ */}
      <section className="classes-faq-section">
        <div className="classes-container faq-grid">
          <div className="faq-heading">
            <h2>Questions parents ask</h2>

            <p>
              Can’t find your answer?{" "}
              <a href="/in/contact-us">Ask the tuition team.</a>
            </p>
          </div>

          <div className="faq-list">
            {faqs.map((faq, index) => (
              <article className="faq-item" key={faq.question}>
                <button
                  type="button"
                  onClick={() =>
                    setOpenFaq(openFaq === index ? null : index)
                  }
                  aria-expanded={openFaq === index}
                >
                  <span>{faq.question}</span>

                  <span className="faq-toggle">
                    {openFaq === index ? "−" : "+"}
                  </span>
                </button>

                {openFaq === index && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
