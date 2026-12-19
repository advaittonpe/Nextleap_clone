
import "./LatestArticles.css";

const articles = [
  {
    category: "CAREER & TRUST · PLANNER",
    title: "Career Change in 2027: A 12-Week Plan to Move Into Data, AI or Cyber Security",
    description:
      "A week-by-week plan to choose your tech path, learn the core tools, build two portfolio projects and start applying, alongside a full-time job.",
    meta: "10 min read · 30 November 2026",
    slug: "career-change-in-2027",
  },
  {
    category: "LANGUAGES · FRENCH",
    title: "French for Canada PR: How French Boosts Your Express Entry Chances",
    description:
      "French-language Express Entry draws, the CRS points French adds, the NCLC 7 scores you need in TEF or TCF Canada, and a realistic timeline.",
    meta: "10 min read · 23 November 2026",
    slug: "french-for-canada-pr",
  },
  {
    category: "CYBER SECURITY · NEWS EXPLAINER",
    title: "The UK Cyber Security and Resilience Bill Explained: What It Means for Cyber Jobs",
    description:
      "Who the new rules cover, how the 24-hour reporting rule works, where the Bill is in Parliament, and which cyber roles are likely to grow.",
    meta: "7 min read · 20 November 2026",
    slug: "uk-cyber-security-bill",
  },
  {
    category: "DATA SCIENCE · COMPARISON",
    title: "Data Analyst vs Data Scientist vs Data Engineer: Which UK Career Fits You?",
    description:
      "What each role does day to day, the tools and maths involved, UK salaries, how people get in, and which one suits your background.",
    meta: "10 min read · 18 November 2026",
    slug: "data-career-comparison",
  },
  {
    category: "LANGUAGES · GERMAN",
    title: "German for Indians in 2027: An A1 to B1 Plan for Jobs, Study and the Opportunity Card",
    description:
      "The German level each route needs, how German adds Opportunity Card points, how long A1 to B1 takes, and a month-by-month study plan.",
    meta: "11 min read · 16 November 2026",
    slug: "german-for-indians",
  },
  {
    category: "ENGLISH · PTE",
    title: "PTE Score for Australian PR in 2027: Competent, Proficient and Superior Explained",
    description:
      "The exact PTE Academic scores for each English level, how many points each adds, what changed in August 2025, and how to prepare for your target.",
    meta: "10 min read · 13 November 2026",
    slug: "pte-score-australian-pr",
  },
  {
    category: "GENERATIVE AI · EXPLAINER",
    title: "What Is Agentic AI? A Plain-English Guide for Career Changers",
    description:
      "What AI agents actually do, how they differ from chatbots, where they are used at work today, and the skills that make you useful alongside them.",
    meta: "9 min read · 12 November 2026",
    slug: "what-is-agentic-ai",
  },
  {
    category: "SCHOOL LEARNING · CLASS 10",
    title: "CBSE Class 10 Board Exams 2027: The Two-Exam System Explained for Parents",
    description:
      "How the compulsory February exam and the optional May exam work, the 2027 date sheet, which marks count, and who should take the second exam.",
    meta: "7 min read · 10 November 2026",
    slug: "cbse-class-10-exams-2027",
  },
  {
    category: "CAREER & TRUST · CHECKLIST",
    title: "How to Choose an Online Data or Tech Course: 10 Questions to Ask Before You Pay",
    description:
      "A plain checklist for comparing tutors, live vs recorded formats, projects, certificates, reviews, price and refunds before you pay.",
    meta: "8 min read · 9 November 2026",
    slug: "how-to-choose-online-tech-course",
  },
  {
    category: "CYBER SECURITY · CAREERS",
    title: "How to Get Into Cyber Security With No Experience",
    description:
      "The entry roles that hire beginners, the skills and labs that count as experience, which certifications are worth it, and what the 2026 UK job data shows.",
    meta: "14 min read · 4 November 2026",
    slug: "cyber-security-no-experience",
  },
  {
    category: "SCHOOL LEARNING · CLASS 10",
    title: "How to Prepare for Class 10 Board Exams: A 90-Day Study Plan (2027)",
    description:
      "Weekly targets for Science, Maths, English and Social Science, a daily timetable, and how to use sample papers so they raise your marks.",
    meta: "13 min read · 30 October 2026",
    slug: "class-10-90-day-study-plan",
  },
  {
    category: "DATA ANALYTICS",
    title: "How to Become a Data Analyst With No Experience",
    description:
      "Learn which skills to build, how to create useful portfolio projects, and how to prepare for entry-level applications.",
    meta: "12 min read · 15 October 2026",
    slug: "become-data-analyst-no-experience",
  },
];

export default function LatestArticles() {
  return (
    <section className="blog-latest">
      <div className="blog-latest-container">
        <div className="blog-latest-heading">
          <span>LATEST ARTICLES</span>
          <h2>Fresh guides and how-tos</h2>
          <p>
            Browse the available articles or explore a subject area below.
          </p>
        </div>

        <div className="blog-articles-grid">
          {articles.map((article) => (
            <article className="blog-article-card" key={article.slug}>
              <span className="blog-article-category">
                {article.category}
              </span>

              <h3>{article.title}</h3>

              <p className="blog-article-description">
                {article.description}
              </p>

              <p className="blog-article-meta">{article.meta}</p>

              <a
                href={`/uk/blog/${article.slug}`}
                className="blog-article-link"
              >
                Read the guide <span>→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
