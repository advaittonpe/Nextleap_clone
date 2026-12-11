
import {
  Pencil,
  FolderOpen,
  Mic,
  MessageCircle,
  Sparkles,
} from "lucide-react";

import "./StudentOutcomes.css";

const outcomeCards = [
  {
    icon: Pencil,
    title: "Industry-ready portfolio",
    description:
      "Build a professional portfolio with practical projects that demonstrate your skills and help you stand out to employers.",
  },
  {
    icon: FolderOpen,
    title: "In-demand technical skills",
    description:
      "Develop expertise in today's most sought-after technologies, including Data Analytics, Data Science, Generative AI, and Cyber Security.",
  },
  {
    icon: Mic,
    title: "Job-ready mindset",
    description:
      "Gain the confidence, problem-solving abilities, and practical experience needed to succeed in today's competitive job market.",
  },
  {
    icon: MessageCircle,
    title: "Hands-on project exp.",
    description:
      "Apply your learning through real-world projects that strengthen your technical skills and prepare you for workplace challenges.",
  },
];

function RotatingFeatureCard() {
  return (
    <div className="outcome-card outcome-visual-card">
      <div className="outcome-abstract-bg" />

      <div className="outcome-orbit">
        <svg
          className="outcome-rotating-text"
          viewBox="0 0 300 300"
          aria-label="NextLeap Education"
        >
          <defs>
            <path
              id="outcome-circle-path"
              d="M 150,150 m -105,0 a 105,105 0 1,1 210,0 a 105,105 0 1,1 -210,0"
            />
          </defs>

          <text>
            <textPath href="#outcome-circle-path">
              NextLeap Education • NextLeap Education •
            </textPath>
          </text>
        </svg>

        <div className="outcome-robot">
          🤖
        </div>
      </div>
    </div>
  );
}

function OutcomeFeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: typeof Pencil;
  title: string;
  description: string;
}) {
  return (
    <article className="outcome-card outcome-feature-card">
      <div className="outcome-icon">
        <Icon size={43} strokeWidth={1.8} />
        <Sparkles className="outcome-icon-sparkle" size={15} />
      </div>

      <div className="outcome-feature-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
}

function OutcomeQuoteCard() {
  return (
    <div className="outcome-card outcome-quote-card">
      <div className="outcome-quote-art" />

      <h3>
        Our learners graduate with practical skills,
        industry-relevant experience, and the
        confidence to take the next step towards
        a successful tech career.
      </h3>
    </div>
  );
}

export default function StudentOutcomes() {
  return (
    <section className="student-outcomes-section">
      <div className="student-outcomes-container">

        <header className="student-outcomes-heading">
          <span>STUDENT OUTCOMES</span>
          <h2>Learning That Leads to Career Growth</h2>
        </header>

        <div className="student-outcomes-grid">

          <RotatingFeatureCard />

          {outcomeCards.slice(0, 2).map((card) => (
            <OutcomeFeatureCard
              key={card.title}
              {...card}
            />
          ))}

          {outcomeCards.slice(2).map((card) => (
            <OutcomeFeatureCard
              key={card.title}
              {...card}
            />
          ))}

          <OutcomeQuoteCard />

        </div>
      </div>
    </section>
  );
}
