
import { useState } from "react";
import { useParams } from "react-router-dom";
import Footer from "../home/components/Footer";
import "./EnglishCourse.css";

const syllabus = [
  {
    level: "A1",
    title: "Beginner",
    duration: "~2 months",
    topics: [
      "Greetings and introductions",
      "Numbers, dates and time",
      "Basic sentence order and verbs",
      "Pronunciation and German sounds",
      "Everyday vocabulary",
    ],
    outcome:
      "Introduce yourself, ask simple questions and use everyday German phrases.",
  },
  {
    level: "A2",
    title: "Elementary",
    duration: "~2 months",
    topics: [
      "Cases and articles in daily use",
      "Past tense basics",
      "Routine, shopping and travel",
      "Short messages and forms",
      "Listening to clear, slow speech",
    ],
    outcome:
      "Talk about your routine, shopping and travel, and write short messages.",
  },
  {
    level: "B1",
    title: "Intermediate",
    duration: "~3 months",
    topics: [
      "Work and travel situations",
      "Describing experiences and plans",
      "Giving opinions and reasons",
      "Longer texts and conversations",
      "Formal and informal letters",
    ],
    outcome:
      "Handle everyday work and travel situations and communicate independently.",
  },
  {
    level: "B2",
    title: "Upper intermediate",
    duration: "~3 months",
    topics: [
      "Discussing work and study topics",
      "Arguing a point of view",
      "Complex sentences and connectors",
      "Workplace and healthcare vocabulary",
      "Exam-style listening and reading",
    ],
    outcome:
      "Discuss work and study topics fluently and write clear, detailed texts.",
  },
  {
    level: "C1",
    title: "Advanced",
    duration: "~4 months",
    topics: [
      "Fluent, precise expression",
      "Academic vocabulary",
      "Long, complex texts",
      "Structured presentations",
      "Nuance and register",
    ],
    outcome:
      "Express yourself fluently and precisely for university and professional life.",
  },
  {
    level: "Exam",
    title: "Goethe / telc / ÖSD prep",
    duration: "Ask us",
    topics: [
      "Test format and scoring",
      "Timed practice for each skill",
      "Writing and speaking feedback",
      "Full mock tests",
      "Strategy for your target level",
    ],
    outcome:
      "Go into the exam knowing the format, with a clear plan for passing.",
  },
];

const audiences = [
  {
    tag: "VISA",
    title: "Family and visa applicants",
    description:
      "A1 is often needed for a spouse visa. Check the requirement for your case.",
  },
  {
    tag: "JOBS",
    title: "Job seekers and professionals",
    description:
      "B1 to B2 is needed for many jobs, including healthcare and nursing roles.",
  },
  {
    tag: "STUDY",
    title: "University applicants",
    description:
      "C1 is needed for many German-taught university courses.",
  },
  {
    tag: "INTEREST",
    title: "Beginners and learners",
    description:
      "Start from zero and build speaking, listening, reading and writing step by step.",
  },
];

const exams = [
  {
    title: "Goethe-Zertifikat",
    tag: "Goethe-Institut exams",
    description:
      "Widely recognised certificates for visas, jobs and study, from A1 up to C2.",
  },
  {
    title: "telc",
    tag: "Language certificates",
    description:
      "Certificates used in Germany for work, integration and study purposes.",
  },
  {
    title: "ÖSD",
    tag: "Austrian diploma",
    description:
      "The Austrian language diploma, recognised for study and work.",
  },
  {
    title: "TestDaF",
    tag: "For university admission",
    description:
      "A German test for admission to universities in Germany.",
  },
];

const batches = [
  {
    title: "Weekday morning",
    tag: "Mon–Fri · before work or college",
    description: "Steady progress with short daily classes.",
  },
  {
    title: "Weekday evening",
    tag: "Mon–Fri · after office hours",
    description: "Popular with working professionals.",
  },
  {
    title: "Weekend",
    tag: "Sat–Sun · longer classes",
    description: "For busy weekdays and college students.",
  },
  {
    title: "Fast-track & one-to-one",
    tag: "Flexible timings",
    description: "For a visa, job or exam deadline.",
  },
];

const steps = [
  {
    number: "1",
    title: "Book a free demo",
    description: "Fill the form or WhatsApp us with your goal.",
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
    title: "Reach your goal",
    description:
      "Mock tests and feedback before your exam, interview or move.",
  },
];

const faqs = [
  {
    question: "How long does it take to learn German up to B1?",
    answer:
      "The duration depends on your starting level and practice. A1 and A2 typically take around two months each, while B1 takes approximately three months.",
  },
  {
    question: "Which level do I need for a visa or job?",
    answer:
      "The required level depends on your visa category, employer or profession. A1 may be required for certain family visa applications, while many jobs require B1 or B2. Always check the official requirement for your case.",
  },
  {
    question: "Goethe, telc, ÖSD or TestDaF?",
    answer:
      "Each exam serves different purposes. Goethe and telc certificates are used for various work and visa requirements, ÖSD is an Austrian certificate, and TestDaF is commonly used for university admission.",
  },
  {
    question: "Do I get an official certificate?",
    answer:
      "You receive a course completion certificate from NextLeap. Official German language certificates are issued by the respective examination bodies after you pass their exams.",
  },
  {
    question: "I am a complete beginner. Can I join?",
    answer:
      "Yes! You can start at A1 without any previous German knowledge. We cover basic vocabulary, grammar, pronunciation and everyday conversations.",
  },
  {
    question: "What are the batch timings?",
    answer:
      "We offer weekday morning, weekday evening and weekend batches. Fast-track and one-to-one options may also be available.",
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
];

function GermanCourse() {
  const { region = "in" } = useParams();

  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    goal: "Work in Germany",
    level: "Not sure",
    batch: "Evening",
  });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const scrollToDemo = () =>
    document.getElementById("german-demo")?.scrollIntoView({
      behavior: "smooth",
    });

  const update = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("");
    setSubmitting(true);

    try {
      const apiBaseUrl =
        import.meta.env.VITE_API_URL || "http://localhost:5000";

      const response = await fetch(`${apiBaseUrl}/api/demo-bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          courseType: "LANGUAGE",
          name: form.name,
          email: form.email,
          phone: form.phone,
          language: "German",
          goal: form.goal,
          level: form.level,
          preferredBatch: form.batch,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to submit your request.");
      }

      setMessage(
        data.message ||
          "Your free German demo booking has been submitted successfully!"
      );

      setForm({
        name: "",
        phone: "",
        email: "",
        goal: "Work in Germany",
        level: "Not sure",
        batch: "Evening",
      });
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <main className="english-course-page">
        <section className="english-hero">
          <div className="english-container">
            <div className="english-breadcrumb">
              <a href={`/${region}`}>Home</a>
              <span>/</span>
              <a href={`/${region}/languages`}>Language classes</a>
              <span>/</span>
              <span>German</span>
            </div>

            <div className="english-hero-grid">
              <div className="english-hero-copy">
                <span className="english-eyebrow">
                  LIVE ONLINE GERMAN CLASSES · JOBS · STUDY · GOETHE
                </span>

                <h1>
                  Online German
                  <br />
                  Course: A1 to C1
                </h1>

                <p>Learn German for jobs, study and life in Germany.</p>

                <div className="english-hero-actions">
                  <button
                    className="english-primary-btn"
                    onClick={scrollToDemo}
                  >
                    Book a free German demo
                  </button>

                  <a
                    className="english-secondary-btn"
                    href="#german-syllabus"
                  >
                    See the syllabus
                  </a>
                </div>

                <div className="english-hero-points">
                  <span>✓ Free level test</span>
                  <span>✓ A1 to C1</span>
                  <span>✓ Goethe exam prep</span>
                </div>
              </div>

              <form
                className="english-demo-card"
                id="german-demo"
                onSubmit={submit}
              >
                <h2>Book a free German demo class</h2>
                <p>Includes a free level test. No payment needed.</p>

                <label>Your name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={update}
                  placeholder="Full name"
                  required
                />

                <label>Mobile number</label>
                <div className="english-phone">
                  <span>+91</span>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={update}
                    placeholder="10-digit number"
                    type="tel"
                    pattern="[0-9]{10}"
                    required
                  />
                </div>

                <label>Email address</label>
                <input
                  name="email"
                  value={form.email}
                  onChange={update}
                  placeholder="you@example.com"
                  type="email"
                  required
                />

                <div className="english-form-row">
                  <div>
                    <label>Your goal</label>
                    <select
                      name="goal"
                      value={form.goal}
                      onChange={update}
                    >
                      <option>Work in Germany</option>
                      <option>Study in Germany</option>
                      <option>Family visa</option>
                      <option>Job opportunities</option>
                      <option>Exam preparation</option>
                      <option>Personal learning</option>
                    </select>
                  </div>

                  <div>
                    <label>Level</label>
                    <select
                      name="level"
                      value={form.level}
                      onChange={update}
                    >
                      <option>Not sure</option>
                      <option>Beginner</option>
                      <option>A1</option>
                      <option>A2</option>
                      <option>B1</option>
                      <option>B2</option>
                      <option>C1</option>
                    </select>
                  </div>
                </div>

                <label>Preferred batch</label>
                <select
                  name="batch"
                  value={form.batch}
                  onChange={update}
                >
                  <option>Morning</option>
                  <option>Evening</option>
                  <option>Weekend</option>
                  <option>Flexible</option>
                </select>

                <button
                  className="english-submit-btn"
                  type="submit"
                  disabled={submitting}
                >
                  {submitting ? "Please wait..." : "Book free demo"}
                </button>

                {message && (
                  <p className="english-form-message" role="status">
                    {message}
                  </p>
                )}

                <small>
                  We only use your details to contact you about this enquiry.
                </small>
              </form>
            </div>
          </div>
        </section>

        <div className="english-feature-strip">
          <div className="english-container">
            <span>✓ Live classes with a trainer</span>
            <span>✓ Small batches</span>
            <span>✓ International CEFR levels</span>
            <span>✓ Morning, evening & weekend</span>
            <span>✓ Speaking practice every class</span>
          </div>
        </div>

        <section className="english-section">
          <div className="english-container">
            <span className="english-eyebrow">WHO IT'S FOR</span>
            <h2>
              Why learners choose our German
              <br className="desktop-break" /> course
            </h2>

            <div className="english-card-grid four">
              {audiences.map((x) => (
                <article className="english-info-card" key={x.tag}>
                  <span className="english-tag">{x.tag}</span>
                  <h3>{x.title}</h3>
                  <p>{x.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="english-section english-soft"
          id="german-syllabus"
        >
          <div className="english-container">
            <span className="english-eyebrow">SYLLABUS</span>
            <h2>What you'll learn at each level</h2>
            <p className="english-section-intro">
              Start at your level and move up one step at a time. Durations are
              typical estimates and depend on your starting point and practice.
            </p>

            <div className="english-syllabus-grid">
              {syllabus.map((x) => (
                <article className="english-syllabus-card" key={x.level}>
                  <div className="english-syllabus-heading">
                    <div>
                      <span className="english-level">{x.level}</span>
                      <h3>{x.title}</h3>
                    </div>
                    <span className="english-duration">{x.duration}</span>
                  </div>

                  <ul>
                    {x.topics.map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>

                  <p className="english-outcome">
                    <strong>After this level:</strong> {x.outcome}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="english-section">
          <div className="english-container">
            <span className="english-eyebrow">EXAM PREPARATION</span>
            <h2>
              Get ready for the German exam you
              <br className="desktop-break" /> need
            </h2>

            <p className="english-section-intro">
              Check which certificate your employer, university or visa
              authority accepts before you book. Exam fees are paid separately
              to the exam body.
            </p>

            <div className="english-card-grid four">
              {exams.map((x) => (
                <article className="english-info-card" key={x.title}>
                  <h3>{x.title}</h3>
                  <strong className="english-blue-label">{x.tag}</strong>
                  <p>{x.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="english-section english-soft">
          <div className="english-container">
            <span className="english-eyebrow">BATCHES</span>
            <h2>Learn around college or office hours</h2>

            <div className="english-card-grid four">
              {batches.map((x) => (
                <article className="english-info-card" key={x.title}>
                  <h3>{x.title}</h3>
                  <strong className="english-blue-label">{x.tag}</strong>
                  <p>{x.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="english-section english-dark">
          <div className="english-container">
            <span className="english-eyebrow">HOW IT WORKS</span>
            <h2>Getting started is simple</h2>

            <div className="english-card-grid four">
              {steps.map((x) => (
                <article className="english-step-card" key={x.number}>
                  <span className="english-step-number">{x.number}</span>
                  <h3>{x.title}</h3>
                  <p>{x.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="english-section">
          <div className="english-container">
            <span className="english-eyebrow">FEES</span>
            <h2>German course fees</h2>
            <p className="english-section-intro">
              Pay one level at a time. Exam fees are paid separately to the
              exam body.
            </p>

            <div className="english-fee-table-wrap">
              <table className="english-fee-table">
                <thead>
                  <tr>
                    <th>Level</th>
                    <th>Duration</th>
                    <th>Fee</th>
                  </tr>
                </thead>
                <tbody>
                  {syllabus.map((x) => (
                    <tr key={x.level}>
                      <td>
                        <strong>{x.level}</strong> · {x.title}
                      </td>
                      <td>{x.duration}</td>
                      <td>
                        <button onClick={scrollToDemo}>Ask us</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="english-fee-pills">
              <span>Free demo & level test</span>
              <span>Pay per level</span>
              <span>Recordings for missed classes</span>
            </div>
          </div>
        </section>

        <section className="english-section english-soft">
          <div className="english-faq-container">
            <span className="english-eyebrow">FAQS</span>
            <h2>German course questions</h2>

            <div className="english-faq-list">
              {faqs.map((x, i) => (
                <article className="english-faq-item" key={x.question}>
                  <button
                    onClick={() =>
                      setOpenFaq(openFaq === i ? null : i)
                    }
                    aria-expanded={openFaq === i}
                  >
                    <span>{x.question}</span>
                    <span>{openFaq === i ? "⌄" : "▸"}</span>
                  </button>

                  {openFaq === i && <p>{x.answer}</p>}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="english-section">
          <div className="english-container">
            <span className="english-eyebrow">OTHER LANGUAGES</span>
            <h2>Explore our other language courses</h2>

            <div className="english-card-grid three">
              <article className="english-info-card">
                <h3>English</h3>
                <p>Spoken English, IELTS and PTE.</p>
                <a href={`/${region}/languages/english`}>
                  See the English course →
                </a>
              </article>

              <article className="english-info-card">
                <h3>French</h3>
                <p>Canada PR, TEF and TCF Canada, DELF and DALF.</p>
                <a href={`/${region}/languages/french`}>
                  See the French course →
                </a>
              </article>

              <article className="english-info-card">
                <h3>All languages</h3>
                <p>Not sure which to pick? Compare courses by goal.</p>
                <a href={`/${region}/languages`}>
                  Compare courses →
                </a>
              </article>
            </div>
          </div>
        </section>

        <section className="english-bottom-cta">
          <div className="english-container">
            <div>
              <h2>Start learning German this week</h2>
              <p>
                Book a free live demo class and level test. No payment needed.
              </p>
            </div>

            <button onClick={scrollToDemo}>Book free demo</button>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default GermanCourse;
