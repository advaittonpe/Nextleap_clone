
import { useState } from "react";
import { useParams } from "react-router-dom";
import Footer from "../home/components/Footer";
import "./LanguageCourses.css";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

const goals = [
  {
    tag: "ENGLISH",
    title: "Speak English confidently at work",
    description: "Interviews, meetings and presentations without hesitation.",
    link: "See the English course",
    href: "english",
  },
  {
    tag: "ENGLISH",
    title: "Crack IELTS or PTE",
    description: "Prepare for the band score you need for study or work abroad.",
    link: "See the English course",
    href: "english",
  },
  {
    tag: "GERMAN",
    title: "Work or study in Germany",
    description: "From A1 for your visa up to B2 or C1 for jobs and university.",
    link: "See the German course",
    href: "german",
  },
  {
    tag: "FRENCH",
    title: "Canada PR (Express Entry)",
    description: "Reach B1 to B2 and prepare for TEF Canada or TCF Canada.",
    link: "See the French course",
    href: "french",
  },
  {
    tag: "FRENCH",
    title: "Study or work with French",
    description: "DELF and DALF preparation for university and careers.",
    link: "See the French course",
    href: "french",
  },
  {
    tag: "SCHOOL",
    title: "School French or German",
    description: "Extra help for students taking French or German as a school subject.",
    link: "Ask us about it",
    href: "demo",
  },
];

const courses = [
  {
    category: "SPEAKING · IELTS · PTE",
    name: "English",
    description: "Speak confidently at work, in interviews and abroad.",
    levels: ["A1–A2", "B1", "B2", "C1"],
    exams: [
      "IELTS Academic",
      "IELTS General Training",
      "PTE Academic",
      "Interview English",
    ],
    slug: "english",
  },
  {
    category: "CANADA PR · TEF · DELF",
    name: "French",
    description: "Learn French for Canada PR, study and careers.",
    levels: ["A1", "A2", "B1", "B2", "C1"],
    exams: ["TEF Canada", "TCF Canada", "DELF A1–B2", "DALF C1"],
    slug: "french",
  },
  {
    category: "JOBS · STUDY · GOETHE",
    name: "German",
    description: "Learn German for jobs, study and life in Germany.",
    levels: ["A1", "A2", "B1", "B2", "C1"],
    exams: ["Goethe-Zertifikat", "telc", "ÖSD", "TestDaF"],
    slug: "german",
  },
];

const steps = [
  {
    number: "1",
    title: "Book a free demo",
    description: "Share your language and goal using the form or WhatsApp.",
  },
  {
    number: "2",
    title: "Take the level test",
    description:
      "A short free test tells us where you should start, so you do not repeat what you know.",
  },
  {
    number: "3",
    title: "Join your batch",
    description:
      "Live classes with speaking, listening, reading, writing and homework.",
  },
  {
    number: "4",
    title: "Get exam-ready",
    description:
      "Mock tests and feedback before your exam, interview or move.",
  },
];

const batches = [
  {
    title: "Weekday morning",
    timing: "Mon–Fri · before work or college",
    description: "Steady progress with short daily classes.",
  },
  {
    title: "Weekday evening",
    timing: "Mon–Fri · after office hours",
    description: "Popular with working professionals.",
  },
  {
    title: "Weekend",
    timing: "Sat–Sun · longer classes",
    description: "For busy weekdays and college students.",
  },
  {
    title: "Fast-track & one-to-one",
    timing: "Flexible timings",
    description: "For a visa, job or exam deadline.",
  },
];

const feeLevels = {
  English: [
    ["A1–A2", "Foundation"],
    ["B1", "Spoken English"],
    ["B2", "Professional English"],
    ["C1", "Advanced English"],
    ["Exam", "IELTS / PTE prep"],
  ],
  French: [
    ["A1", "Beginner"],
    ["A2", "Elementary"],
    ["B1", "Intermediate"],
    ["B2", "Upper intermediate"],
    ["C1", "Advanced"],
    ["Exam", "TEF / TCF / DELF prep"],
  ],
  German: [
    ["A1", "Beginner"],
    ["A2", "Elementary"],
    ["B1", "Intermediate"],
    ["B2", "Upper intermediate"],
    ["C1", "Advanced"],
    ["Exam", "Goethe / telc / ÖSD prep"],
  ],
};

const faqs = [
  {
    question: "Which languages can I study?",
    answer:
      "You can study English, French and German through live online classes. We offer beginner to advanced levels.",
  },
  {
    question: "Do I get an official certificate?",
    answer:
      "You get a NextLeap course completion certificate for each level. Official certificates come from exam bodies such as Goethe-Institut, France Éducation international (TEF, TCF, DELF) and IDP or British Council (IELTS). We prepare you for these exams; the exam fee is paid separately to the exam centre.",
  },
  {
    question: "I am a complete beginner. Can I join?",
    answer:
      "Yes. Beginner batches start from zero. If you already know some of the language, take the free level test and we will place you in the right batch.",
  },
  {
    question: "What are the batch timings?",
    answer:
      "Weekday morning, weekday evening and weekend batches, so you can learn around college or office hours. Fast-track and one-to-one options are also available.",
  },
  {
    question: "What if I miss a class?",
    answer:
      "Contact our team for information about recordings and support for missed classes.",
  },
  {
    question: "Is the demo class free?",
    answer:
      "Yes. The demo class and level test are free. No payment is needed to book your demo.",
  },
  {
    question: "How do I confirm the timetable and fee?",
    answer:
      "Share your details through the demo form. Our team will call you to discuss your goal, available batches, timetable and fees.",
  },
];

function LanguageCourses() {
  const { region = "in" } = useParams();

  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    language: "",
    goal: "Career",
    level: "Beginner",
    batch: "Evening",
  });

  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error" | "">("");

  const updateField = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const scrollToDemo = () => {
    document.getElementById("demo-booking")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setMessage("");
    setMessageType("");

    if (!formData.language) {
      setMessage("Please select a language.");
      setMessageType("error");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(`${API_URL}/api/demo-bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          courseType: "LANGUAGE",
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          language: formData.language,
          goal: formData.goal,
          level: formData.level,
          preferredBatch: formData.batch,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to submit your request."
        );
      }

      setMessage(
        data.message ||
          "Your free demo booking has been submitted successfully!"
      );
      setMessageType("success");

      setFormData({
        name: "",
        phone: "",
        email: "",
        language: "",
        goal: "Career",
        level: "Beginner",
        batch: "Evening",
      });
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
      setMessageType("error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <main className="language-page">
        {/* HERO */}
        <section className="language-hero">
          <div className="language-container">
            <div className="language-breadcrumb">
              <a href={`/${region}`}>Home</a>
              <span>/</span>
              <span>Language classes</span>
            </div>

            <div className="language-hero-grid">
              <div className="language-hero-content">
                <span className="language-eyebrow">
                  LIVE ONLINE CLASSES · BEGINNER TO C1
                </span>

                <h1>Learn English, French and German online</h1>

                <p>
                  Live small-batch classes, from your first word to exam-ready.
                  Start by sharing your goal, your current level and the times
                  that work for you.
                </p>

                <div className="language-hero-actions">
                  <button
                    onClick={scrollToDemo}
                    className="language-primary-btn"
                  >
                    Book a free demo class
                  </button>

                  <a
                    href="#language-courses"
                    className="language-secondary-btn"
                  >
                    Find your course
                  </a>
                </div>

                <div className="language-hero-points">
                  <span>✓ Free level test</span>
                  <span>✓ Weekday & weekend batches</span>
                  <span>✓ Exam preparation</span>
                </div>
              </div>

              <div className="language-before-card">
                <h3>Before you choose</h3>
                <ul>
                  <li>Tell us your learning goal</li>
                  <li>Share your current level</li>
                  <li>Ask about class format and schedule</li>
                  <li>Confirm fees and available support</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* LEARNING GOALS */}
        <section className="language-section">
          <div className="language-container">
            <span className="language-eyebrow">START WITH YOUR GOAL</span>
            <h2>Why do you want to learn a language?</h2>

            <p className="language-section-description">
              Pick the goal closest to yours and we will point you to the right
              course.
            </p>

            <div className="language-goals-grid">
              {goals.map((goal, index) => (
                <article className="language-goal-card" key={index}>
                  <span className="language-tag">{goal.tag}</span>
                  <h3>{goal.title}</h3>
                  <p>{goal.description}</p>

                  <a
                    href={
                      goal.href === "demo"
                        ? "#demo-booking"
                        : `/${region}/languages/${goal.href}`
                    }
                    onClick={
                      goal.href === "demo"
                        ? (e) => {
                            e.preventDefault();
                            scrollToDemo();
                          }
                        : undefined
                    }
                  >
                    {goal.link} →
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* COURSE CARDS */}
        <section
          className="language-section language-course-section"
          id="language-courses"
        >
          <div className="language-container">
            <span className="language-eyebrow">COURSES</span>
            <h2>Choose your language</h2>

            <p className="language-section-description">
              Every course follows the CEFR levels used by international exams,
              from A1 (beginner) to C1 (advanced).
            </p>

            <div className="language-course-grid">
              {courses.map((course) => (
                <article className="language-course-card" key={course.name}>
                  <span className="language-eyebrow">
                    {course.category}
                  </span>

                  <h3>{course.name}</h3>
                  <p>{course.description}</p>

                  <h4>LEVELS</h4>

                  <div className="language-pills">
                    {course.levels.map((level) => (
                      <span key={level}>{level}</span>
                    ))}
                  </div>

                  <h4>EXAM PREPARATION</h4>

                  <div className="language-pills exam-pills">
                    {course.exams.map((exam) => (
                      <span key={exam}>{exam}</span>
                    ))}
                  </div>

                  <a
                    href={`/${region}/languages/${course.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setFormData((previous) => ({
                        ...previous,
                        language: course.name,
                      }));
                      scrollToDemo();
                    }}
                  >
                    Explore {course.name} →
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="language-how-section">
          <div className="language-container">
            <span className="language-eyebrow">HOW IT WORKS</span>
            <h2>Getting started is simple</h2>

            <div className="language-steps-grid">
              {steps.map((step) => (
                <article className="language-step-card" key={step.number}>
                  <span className="language-step-number">
                    {step.number}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* BATCHES */}
        <section className="language-section">
          <div className="language-container">
            <span className="language-eyebrow">BATCHES</span>
            <h2>Learn around college or office hours</h2>

            <div className="language-batches-grid">
              {batches.map((batch) => (
                <article className="language-batch-card" key={batch.title}>
                  <h3>{batch.title}</h3>
                  <strong>{batch.timing}</strong>
                  <p>{batch.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FEES */}
        <section className="language-section language-fees-section">
          <div className="language-container">
            <span className="language-eyebrow">FEES</span>
            <h2>Simple fees, per level</h2>

            <p className="language-section-description">
              Pay one level at a time. Exam fees are paid separately to the
              exam body.
            </p>

            <div className="language-fees-grid">
              {Object.entries(feeLevels).map(([language, levels]) => (
                <article className="language-fee-card" key={language}>
                  <h3>{language}</h3>

                  {levels.map(([level, description]) => (
                    <div className="language-fee-row" key={level}>
                      <span>
                        <strong>{level}</strong> · {description}
                      </span>
                      <button
                        onClick={() => {
                          setFormData((previous) => ({
                            ...previous,
                            language,
                          }));
                          scrollToDemo();
                        }}
                      >
                        Ask us
                      </button>
                    </div>
                  ))}

                  <button
                    className="language-fee-details"
                    onClick={() => {
                      setFormData((previous) => ({
                        ...previous,
                        language,
                      }));
                      scrollToDemo();
                    }}
                  >
                    Details →
                  </button>
                </article>
              ))}
            </div>

            <div className="language-fee-benefits">
              <span>Free demo & level test</span>
              <span>Pay per level</span>
              <span>Recordings for missed classes</span>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="language-section language-faq-section">
          <div className="language-faq-container">
            <span className="language-eyebrow">FAQS</span>
            <h2>Questions learners ask us</h2>

            <div className="language-faq-list">
              {faqs.map((faq, index) => (
                <article className="language-faq-item" key={faq.question}>
                  <button
                    className="language-faq-question"
                    onClick={() =>
                      setFaqOpen(faqOpen === index ? null : index)
                    }
                    aria-expanded={faqOpen === index}
                  >
                    <span>{faq.question}</span>
                    <span>{faqOpen === index ? "−" : "▸"}</span>
                  </button>

                  {faqOpen === index && (
                    <p className="language-faq-answer">{faq.answer}</p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* DEMO FORM */}
        <section className="language-demo-section" id="demo-booking">
          <div className="language-container language-demo-grid">
            <div className="language-demo-content">
              <span className="language-eyebrow">FREE DEMO CLASS</span>
              <h2>Say your first sentence this week</h2>

              <p>
                Book a free live demo class and level test. Tell us your goal
                and the team will call you to arrange a time.
              </p>

              <ul>
                <li>✓ Free demo and level test, no payment needed</li>
                <li>✓ We confirm levels, timings and fees on the call</li>
                <li>✓ Weekday, weekend and one-to-one options</li>
              </ul>
            </div>

            <form
              className="language-demo-form"
              onSubmit={handleSubmit}
            >
              <h3>Book a free demo class</h3>
              <p>Includes a free level test. No payment needed.</p>

              <label htmlFor="language-name">Your name</label>
              <input
                id="language-name"
                name="name"
                value={formData.name}
                onChange={updateField}
                placeholder="Full name"
                required
              />

              <label htmlFor="language-phone">Mobile number</label>
              <div className="language-phone-input">
                <span>+91</span>
                <input
                  id="language-phone"
                  name="phone"
                  value={formData.phone}
                  onChange={updateField}
                  placeholder="10-digit number"
                  type="tel"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  required
                />
              </div>

              <label htmlFor="language-email">Email address</label>
              <input
                id="language-email"
                name="email"
                value={formData.email}
                onChange={updateField}
                placeholder="you@example.com"
                type="email"
                required
              />

              <label htmlFor="language-select">Language</label>
              <select
                id="language-select"
                name="language"
                value={formData.language}
                onChange={updateField}
                required
              >
                <option value="">Select</option>
                <option value="English">English</option>
                <option value="French">French</option>
                <option value="German">German</option>
              </select>

              <div className="language-form-row">
                <div>
                  <label htmlFor="language-goal">Your goal</label>
                  <select
                    id="language-goal"
                    name="goal"
                    value={formData.goal}
                    onChange={updateField}
                  >
                    <option>Career</option>
                    <option>Study abroad</option>
                    <option>Immigration</option>
                    <option>Exam preparation</option>
                    <option>Personal learning</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="language-level">Level</label>
                  <select
                    id="language-level"
                    name="level"
                    value={formData.level}
                    onChange={updateField}
                  >
                    <option>Beginner</option>
                    <option>A1</option>
                    <option>A2</option>
                    <option>B1</option>
                    <option>B2</option>
                    <option>C1</option>
                    <option>Not sure</option>
                  </select>
                </div>
              </div>

              <label htmlFor="language-batch">Preferred batch</label>
              <select
                id="language-batch"
                name="batch"
                value={formData.batch}
                onChange={updateField}
              >
                <option>Morning</option>
                <option>Evening</option>
                <option>Weekend</option>
                <option>Flexible</option>
              </select>

              <button type="submit" disabled={submitting}>
                {submitting ? "Please wait..." : "Book free demo"}
              </button>

              {message && (
                <p
                  className="language-form-message"
                  role="status"
                  style={{
                    color:
                      messageType === "success" ? "green" : "red",
                  }}
                >
                  {message}
                </p>
              )}

              <small>
                We only use your details to contact you about this enquiry.
              </small>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default LanguageCourses;
