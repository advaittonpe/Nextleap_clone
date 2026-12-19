
import { useState } from "react";
import { useParams } from "react-router-dom";
import "./BlogDetail.css";
import Footer from "../home/components/Footer";

const sections = [
  { id: "analyst-role", label: "What does an analyst do?" },
  { id: "skills", label: "Skills to learn first" },
  { id: "step-plan", label: "Step-by-step plan" },
  { id: "timeline", label: "How long it takes" },
  { id: "portfolio", label: "A useful portfolio" },
  { id: "faq", label: "Common questions" },
];

const faqs = [
  {
    question: "Can I become a data analyst with no experience?",
    answer:
      "Yes. A beginner can build relevant skills through structured practice and projects. Employers vary, so focus on showing how you use data to answer a clear question.",
  },
  {
    question: "Do I need a degree?",
    answer:
      "Requirements vary by employer and role. A degree may be requested for some positions, while other employers place more emphasis on demonstrable analytical skills and relevant experience.",
  },
  {
    question: "Should I learn SQL or Python first?",
    answer:
      "For many entry-level analyst workflows, SQL is a useful early skill because it helps retrieve and combine data. Python can follow when you need automation or more flexible analysis.",
  },
  {
    question: "How long does it take to learn the basics?",
    answer:
      "It depends on your starting point and weekly study time. A consistent plan over several months is a more useful expectation than a guaranteed timeline.",
  },
  {
    question: "How many portfolio projects should I make?",
    answer:
      "Start with two or three complete projects that show a question, clean analysis, a clear visual or report and a short explanation of the findings. Quality and clarity matter more than a large project count.",
  },
];

export default function BlogDetail() {
  const { region = "uk" } = useParams<{ region: string }>();

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeSection, setActiveSection] = useState("analyst-role");

  const scrollToSection = (id: string) => {
    setActiveSection(id);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      alert("Link copied!");
    } catch {
      alert("Unable to copy the link. Please copy it from your browser.");
    }
  };

  return (
    <>
      <main className="blog-detail">
        <div className="bd-container">
          {/* ARTICLE HEADER */}
          <header className="bd-header">
            <div className="bd-breadcrumb">
              <a href={`/${region}`}>Home</a>
              <span>›</span>
              <a href={`/${region}/blog`}>Blog</a>
              <span>›</span>
              <span>Data Analytics</span>
            </div>

            <div className="bd-category">
              DATA ANALYTICS · BEGINNER’S GUIDE
            </div>

            <h1>How to Become a Data Analyst With No Experience</h1>

            <p className="bd-subtitle">
              Learn which skills to prioritize, how to build a portfolio
              that shows your thinking, and how to prepare for entry-level
              applications.
            </p>

            <div className="bd-author">
              <div className="bd-avatar">NL</div>
              <div>
                <strong>NextLeap Education</strong>
                <span>Published 15 October 2026 · 12 min read</span>
              </div>
            </div>

            <div className="bd-tags">
              <span>Excel</span>
              <span>SQL</span>
              <span>Power BI</span>
              <span>Portfolio</span>
            </div>
          </header>

          {/* ARTICLE BODY AND SIDEBAR */}
          <div className="bd-layout">
            <article className="bd-content">
              <div className="bd-short-answer">
                <strong>SHORT ANSWER</strong>
                <p>
                  Learn Excel, SQL and one business intelligence tool such
                  as Power BI or Tableau. Then build portfolio projects
                  that show how you clean data, investigate a question and
                  explain your findings. Add Python when it supports your
                  goals.
                </p>
              </div>

              {/* WHAT DOES AN ANALYST DO */}
              <section id="analyst-role" className="bd-section">
                <h2>What does a data analyst do?</h2>
                <p>
                  A data analyst collects and cleans data, looks for
                  patterns, and explains what the findings mean so a team
                  can make informed decisions. Depending on the role, the
                  work may include writing SQL queries, building dashboards
                  and presenting findings.
                </p>
                <p>
                  Good analysis starts with a clear question. Accuracy,
                  context and an honest explanation of limitations matter
                  alongside the tools.
                </p>
              </section>

              {/* SKILLS */}
              <section id="skills" className="bd-section">
                <h2>Skills to learn first</h2>

                <div className="bd-table-wrap">
                  <table className="bd-table">
                    <thead>
                      <tr>
                        <th>Skill</th>
                        <th>What it helps you do</th>
                        <th>Priority</th>
                      </tr>
                    </thead>

                    <tbody>
                      <tr>
                        <td>Spreadsheets</td>
                        <td>
                          Clean, sort and summarise data; use formulas
                          and pivot tables.
                        </td>
                        <td>Start here</td>
                      </tr>

                      <tr>
                        <td>SQL</td>
                        <td>
                          Retrieve, filter, join and aggregate data
                          stored in databases.
                        </td>
                        <td>Core skill</td>
                      </tr>

                      <tr>
                        <td>Power BI or Tableau</td>
                        <td>
                          Build visual reports and dashboards around
                          a business question.
                        </td>
                        <td>Core skill</td>
                      </tr>

                      <tr>
                        <td>Communication</td>
                        <td>
                          Explain findings, assumptions and next steps
                          to other people.
                        </td>
                        <td>Use throughout</td>
                      </tr>

                      <tr>
                        <td>Python</td>
                        <td>
                          Automate repeat work and explore larger or
                          more complex datasets.
                        </td>
                        <td>Add next</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* STEP-BY-STEP PLAN */}
              <section id="step-plan" className="bd-section">
                <h2>Step-by-step plan</h2>

                <div className="bd-steps">
                  <div className="bd-step">
                    <span>1</span>
                    <div>
                      <h3>Get comfortable with spreadsheets</h3>
                      <p>
                        Practise sorting, filtering, formulas, lookups,
                        pivot tables, data checks and basic charts with
                        tidy and messy datasets.
                      </p>
                    </div>
                  </div>

                  <div className="bd-step">
                    <span>2</span>
                    <div>
                      <h3>Learn SQL by answering questions</h3>
                      <p>
                        Work through SELECT, WHERE, GROUP BY, JOIN and
                        window functions. Explain what each query returns,
                        not only how to write it.
                      </p>
                    </div>
                  </div>

                  <div className="bd-step">
                    <span>3</span>
                    <div>
                      <h3>Choose one dashboard tool</h3>
                      <p>
                        Learn to shape a small dataset, select useful
                        measures and design a report that helps someone
                        make a decision.
                      </p>
                    </div>
                  </div>

                  <div className="bd-step">
                    <span>4</span>
                    <div>
                      <h3>Build complete portfolio projects</h3>
                      <p>
                        Choose a question, document data cleaning, show
                        your analysis, present a visual result and write
                        a short plain-language conclusion.
                      </p>
                    </div>
                  </div>

                  <div className="bd-step">
                    <span>5</span>
                    <div>
                      <h3>Prepare for applications</h3>
                      <p>
                        Describe your projects clearly, tailor your CV
                        to the role and practise explaining your process
                        and trade-offs.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* TIMELINE */}
              <section id="timeline" className="bd-section">
                <h2>How long it takes</h2>
                <p>
                  There is no single timeline. Your starting point,
                  available study time and practice routine all matter.
                  Set a weekly schedule you can sustain and review
                  progress by what you can do: clean a dataset, write
                  useful queries, build a report and explain the result.
                </p>
              </section>

              {/* PORTFOLIO */}
              <section id="portfolio" className="bd-section">
                <h2>What makes a useful portfolio?</h2>

                <ul className="bd-checklist">
                  <li>
                    Use a clear question that a real organisation might
                    care about.
                  </li>
                  <li>
                    Describe where the data came from and any important
                    limitations.
                  </li>
                  <li>
                    Show the cleaning and analysis steps so your work
                    can be followed.
                  </li>
                  <li>
                    Include a visual or dashboard that supports the
                    conclusion.
                  </li>
                  <li>
                    Write a short summary of what you found and what
                    you would investigate next.
                  </li>
                </ul>
              </section>

              {/* FAQ */}
              <section id="faq" className="bd-section bd-faq-section">
                <h2>Starting a data analyst career</h2>

                <div className="bd-faq-list">
                  {faqs.map((faq, index) => {
                    const isOpen = openFaq === index;

                    return (
                      <div className="bd-faq-item" key={faq.question}>
                        <button
                          className="bd-faq-question"
                          onClick={() =>
                            setOpenFaq(isOpen ? null : index)
                          }
                          aria-expanded={isOpen}
                        >
                          <span>{faq.question}</span>
                          <span>{isOpen ? "−" : "+"}</span>
                        </button>

                        {isOpen && (
                          <div className="bd-faq-answer">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* FINAL CTA */}
              <div className="bd-final-cta">
                <div>
                  <h3>Ready to plan your next step?</h3>
                  <p>
                    Review the Data Analytics curriculum or talk with
                    the team about a learning path that matches your goals.
                  </p>
                </div>

                <a href={`/${region}/data-analytics`}>
                  Explore Data Analytics <span>→</span>
                </a>
              </div>

              {/* SHARE */}
              <div className="bd-share">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    "How to Become a Data Analyst With No Experience " +
                      window.location.href
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Share on WhatsApp
                </a>

                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                    window.location.href
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Share on Facebook
                </a>

                <button onClick={copyLink}>Copy link</button>
              </div>
            </article>

            {/* RIGHT SIDEBAR */}
            <aside className="bd-sidebar">
              <div className="bd-toc">
                <h3>On this page</h3>

                <nav>
                  {sections.map((section) => (
                    <button
                      key={section.id}
                      className={
                        activeSection === section.id ? "active" : ""
                      }
                      onClick={() => scrollToSection(section.id)}
                    >
                      {section.label}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="bd-practice-card">
                <h3>Keep practising</h3>
                <p>
                  Explore the workbook structure for guided exercises
                  across spreadsheets, SQL, dashboards and Python.
                </p>

                <a href={`/${region}/ebooks/data-analytics`}>
                  View the e-book
                </a>
              </div>
            </aside>
          </div>
        </div>

        {/* RELATED GUIDES */}
        <section className="bd-related">
          <div className="bd-related-container">
            <span>KEEP READING</span>
            <h2>Related guides</h2>

            <div className="bd-related-grid">
              <a href={`/${region}/blog`} className="bd-related-card">
                <div className="bd-related-icon purple">▤</div>
                <div className="bd-related-info">
                  <span>SCHOOL LEARNING</span>
                  <h3>
                    How to Prepare for Class 10 Board Exams: A 90-Day
                    Study Plan (2027)
                  </h3>
                  <p>
                    Weekly targets, a daily timetable and a sample-paper
                    routine for CBSE Class 10.
                  </p>
                  <strong>13 min read</strong>
                </div>
              </a>

              <a
                href={`/${region}/data-analytics`}
                className="bd-related-card"
              >
                <div className="bd-related-icon blue">▤</div>
                <div className="bd-related-info">
                  <span>DATA ANALYTICS</span>
                  <h3>NextLeap Data Analytics Programme</h3>
                  <p>
                    See the skills and tools covered across the NextLeap
                    Data Analytics course.
                  </p>
                  <strong>Programme</strong>
                </div>
              </a>

              <a
                href={`/${region}/ebooks/data-analytics`}
                className="bd-related-card"
              >
                <div className="bd-related-icon teal">▤</div>
                <div className="bd-related-info">
                  <span>E-BOOK</span>
                  <h3>Data Analytics Practice E-Book</h3>
                  <p>
                    Guided exercises across spreadsheets, SQL,
                    dashboards and Python.
                  </p>
                  <strong>E-book</strong>
                </div>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
