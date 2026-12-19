
import { useRegion } from "../../context/RegionContext";
import "./CareerGuides.css";
import Footer from "../home/components/Footer";

const careers = [
  {
    title: "Data Analytics",
    description: "Transform data into business insights.",
    skills: ["Beginner Friendly", "Reporting and insights", "Power BI · SQL · Excel"],
    link: "data-analytics",
  },
  {
    title: "Data Science",
    description: "Build predictive models using AI.",
    skills: ["Intermediate", "Statistics and models", "Python · ML · Statistics"],
    link: "data-science",
  },
  {
    title: "Generative AI",
    description: "Create intelligent AI-powered applications.",
    skills: ["Language models", "Prompt design", "LLMs · Prompt Engineering"],
    link: "generative-ai",
  },
  {
    title: "Cyber Security",
    description: "Protect businesses against cyber threats.",
    skills: ["Threat awareness", "Security foundations", "Security · Networking"],
    link: "cyber-security",
  },
];

const formats = [
  {
    title: "Live Mentor-Led Programmes",
    description:
      "Review the live options for Data Analytics, Data Science, Generative AI and Cyber Security. Confirm current schedules and support with the team.",
    link: "Explore live programmes",
    href: "programmes",
  },
  {
    title: "Recorded Programmes",
    description:
      "Compare self-paced recorded courses by subject, then check the current course outline, access terms and fees.",
    link: "Explore recorded courses",
    href: "recorded-programmes",
    featured: true,
  },
  {
    title: "Practice E-Books",
    description:
      "Browse independent study resources covering Data Analytics, Data Science, Generative AI and Cyber Security.",
    link: "Browse E-Books",
    href: "ebooks",
  },
];

const comparison = [
  ["Data Analytics", "Problem Solvers", "Beginner", "Excel, SQL, Power BI", "Reporting"],
  ["Data Science", "Programming & AI", "Intermediate", "Python, ML, Statistics", "Models"],
  ["Generative AI", "Innovation", "Intermediate", "LLMs, Prompt Engineering", "AI workflows"],
  ["Cyber Security", "Security & Networking", "Intermediate", "Linux, SIEM, Networking", "Security"],
];

const matches = [
  {
    title: "I Enjoy Working with Data",
    description:
      "I like finding trends, analysing information and helping businesses make smarter decisions.",
    recommendation: "Data Analytics",
    link: "data-analytics",
  },
  {
    title: "I Love Building AI",
    description:
      "I enjoy experimenting with intelligent systems and creating AI-powered applications.",
    recommendation: "Generative AI",
    link: "generative-ai",
    featured: true,
  },
  {
    title: "I Enjoy Programming",
    description:
      "I like solving complex problems with code and working with machine learning.",
    recommendation: "Data Science",
    link: "data-science",
  },
  {
    title: "I Like Protecting Systems",
    description:
      "I'm interested in cyber threats, digital security, and protecting organisations.",
    recommendation: "Cyber Security",
    link: "cyber-security",
  },
];

const pathways = [
  {
    title: "Data Analytics",
    roles: ["Junior Analyst", "Data Analyst", "Senior Analyst", "Analytics Manager", "Head of Analytics"],
  },
  {
    title: "Data Science",
    roles: ["Junior Data Scientist", "Data Scientist", "Senior Data Scientist", "Lead Scientist", "AI Director"],
  },
  {
    title: "Generative AI",
    roles: ["AI Associate", "Prompt Engineer", "AI Engineer", "AI Consultant", "AI Solutions Architect"],
  },
  {
    title: "Cyber Security",
    roles: ["SOC Analyst", "Security Analyst", "Security Engineer", "Security Manager", "Chief Information Security Officer"],
  },
];

const salaryRows = [
  "Data Analytics",
  "Data Science",
  "Generative AI",
  "Cyber Security",
];

const faqs = [
  {
    question: "Which technology career is best for beginners?",
    answer:
      "Data Analytics is often a great starting point for beginners, while the best choice ultimately depends on your interests and career goals.",
  },
  {
    question: "Do I need coding experience?",
    answer:
      "Some pathways require more programming than others. Several programmes are designed to help beginners build coding skills gradually.",
  },
  {
    question: "Can I switch careers into technology?",
    answer:
      "Yes. Many professionals successfully transition into technology by gaining practical skills, completing projects, and building a strong portfolio.",
  },
  {
    question: "How do I choose the right programme?",
    answer:
      "Compare your interests, existing skills, and long-term goals, or speak with our advisors for personalised guidance on selecting the most suitable pathway.",
  },
];

export default function CareerGuides() {
  const { region } = useRegion();

  const courseUrl = (slug: string) => `/${region}/${slug}`;

  return (
    <main className="cg-page">
      {/* HERO BANNER */}
      <section className="cg-hero">
        <div className="cg-hero-inner">
          <h1>Career Guides for Data, AI and Cyber Security</h1>
          <div className="cg-breadcrumb">
            <a href={`/${region}`}>⌂ Home</a>
            <span>/</span>
            <span>Career Guides</span>
          </div>
        </div>
      </section>

      {/* CAREER EXPLORER */}
      <section className="cg-section cg-explorer">
        <div className="cg-container">
          <div className="cg-heading">
            <span className="cg-label">CAREER EXPLORER</span>
            <h2>Discover Your Ideal Technology Career</h2>
            <p>
              Explore four high-demand technology careers and find the path
              that aligns with your interests, skills, and ambitions.
            </p>
          </div>

          <div className="cg-career-grid">
            {careers.map((career) => (
              <article className="cg-career-card" key={career.title}>
                <h3>{career.title}</h3>
                <p>{career.description}</p>
                <ul>
                  {career.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
                <a href={courseUrl(career.link)}>
                  Explore Guide <span>→</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMME FORMATS */}
      <section className="cg-section cg-formats">
        <div className="cg-container">
          <div className="cg-heading">
            <span className="cg-label">PROGRAMME FORMATS</span>
            <h2>Choose how you want to build your skills</h2>
            <p>
              Explore the existing live, recorded and study-resource options
              for the four technology subjects.
            </p>
          </div>

          <div className="cg-format-grid">
            {formats.map((format) => (
              <article
                className={`cg-format-card ${format.featured ? "cg-featured" : ""}`}
                key={format.title}
              >
                <h3>{format.title}</h3>
                <p>{format.description}</p>
                <a href={courseUrl(format.href)}>
                  {format.link} <span>→</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CAREER COMPARISON */}
      <section className="cg-section cg-comparison">
        <div className="cg-container">
          <div className="cg-heading">
            <span className="cg-label">COMPARE CAREER PATHS</span>
            <h2>Which Technology Career Matches Your Goals?</h2>
            <p>
              Compare our most popular technology career pathways to
              understand the skills, tools, and opportunities each one offers.
            </p>
          </div>

          <div className="cg-table-wrap">
            <table className="cg-table">
              <thead>
                <tr>
                  <th>CAREER</th>
                  <th>IDEAL FOR</th>
                  <th>CODING LEVEL</th>
                  <th>KEY TOOLS</th>
                  <th>STUDY FOCUS</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row[0]}>
                    <td>{row[0]}</td>
                    <td>{row[1]}</td>
                    <td>{row[2]}</td>
                    <td>{row[3]}</td>
                    <td><span className="cg-green-dot" />{row[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FIND YOUR MATCH */}
      <section className="cg-section cg-match">
        <div className="cg-container">
          <div className="cg-heading">
            <span className="cg-label">FIND YOUR MATCH</span>
            <h2>Which Career Fits You?</h2>
            <p>
              Everyone has different strengths. Explore the statements below
              and discover which technology pathway aligns with your interests.
            </p>
          </div>

          <div className="cg-match-grid">
            {matches.map((match) => (
              <article
                className={`cg-match-card ${match.featured ? "cg-match-featured" : ""}`}
                key={match.title}
              >
                <h3>{match.title}</h3>
                <p>{match.description}</p>
                <a href={courseUrl(match.link)}>
                  Recommended: {match.recommendation}
                  <span>→</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CAREER PATHWAYS */}
      <section className="cg-section cg-pathways">
        <div className="cg-container">
          <div className="cg-heading">
            <span className="cg-label">CAREER PROGRESSION</span>
            <h2>See Where Your Career Can Take You</h2>
          </div>

          <div className="cg-pathway-grid">
            {pathways.map((pathway, index) => (
              <article className={`cg-pathway-card cg-pathway-${index}`} key={pathway.title}>
                <h3>{pathway.title}</h3>
                <span className="cg-pathway-line" />
                <div className="cg-role-list">
                  {pathway.roles.map((role, roleIndex) => (
                    <div className="cg-role" key={role}>
                      <span>{role}</span>
                      {roleIndex !== pathway.roles.length - 1 && (
                        <span className="cg-down-arrow">↓</span>
                      )}
                    </div>
                  ))}
                </div>
                <a href={courseUrl(careers[index].link)} aria-label={`Explore ${pathway.title}`}>
                  ↑
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SALARY INFORMATION */}
      <section className="cg-section cg-salary">
        <div className="cg-container">
          <div className="cg-heading">
            <span className="cg-label">SALARY INFORMATION</span>
            <h2>Research pay in your local market</h2>
            <p>
              Pay depends on role, experience, location and employer. Use
              current local job listings and salary sources when comparing expectations.
            </p>
          </div>

          <div className="cg-table-wrap">
            <table className="cg-table">
              <thead>
                <tr>
                  <th>CAREER</th>
                  <th>ENTRY LEVEL</th>
                  <th>MID LEVEL</th>
                  <th>SENIOR LEVEL</th>
                  <th>LEADERSHIP</th>
                </tr>
              </thead>
              <tbody>
                {salaryRows.map((career) => (
                  <tr key={career}>
                    <td>{career}</td>
                    <td>Varies by location</td>
                    <td>Varies by location</td>
                    <td>Varies by location</td>
                    <td><span className="cg-green-dot" />Varies by location</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="cg-section cg-faq">
        <div className="cg-faq-container">
          <div className="cg-heading">
            <span className="cg-label">FREQUENTLY ASKED QUESTIONS</span>
            <h2>Answers to Common Career Questions</h2>
          </div>

          <div className="cg-faq-list">
            {faqs.map((faq) => (
              <details className="cg-faq-item" key={faq.question}>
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
