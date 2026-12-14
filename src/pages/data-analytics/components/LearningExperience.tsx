
import "./LearningExperience.css";

const features = [
  {
    id: 1,
    icon: "robot",
    title: "Live & Recorded Sessions",
    description:
      "Attend live classes or revisit recorded lessons whenever you need additional practice.",
  },
  {
    id: 2,
    icon: "document",
    title: "Interactive Learning & Progress Tracking",
    description:
      "Complete quizzes, assignments, assessments, and monitor your learning progress through a personalised dashboard.",
  },
  {
    id: 3,
    icon: "settings",
    title: "Projects, Resources & Mobile Access",
    description:
      "Submit projects, download learning materials, and access the platform anytime with a mobile-friendly experience.",
  },
];

function FeatureIcon({ type }: { type: string }) {
  if (type === "robot") {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <g fill="currentColor">
          <rect x="15" y="17" width="34" height="31" rx="10" />
          <rect x="28" y="8" width="8" height="10" rx="3" />
          <circle cx="32" cy="7" r="3" />
          <circle cx="24" cy="30" r="3" fill="#34403f" />
          <circle cx="40" cy="30" r="3" fill="#34403f" />
          <path d="M24 39 Q32 46 40 39" fill="none" stroke="#34403f" strokeWidth="3" strokeLinecap="round" />
          <circle cx="11" cy="29" r="5" />
          <circle cx="53" cy="29" r="5" />
          <rect x="22" y="47" width="5" height="7" rx="2" />
          <rect x="37" y="47" width="5" height="7" rx="2" />
        </g>
      </svg>
    );
  }

  if (type === "document") {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path
          d="M18 7h20l13 13v34a3 3 0 0 1-3 3H18a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3z"
          fill="currentColor"
        />
        <path d="M38 7v14h13" fill="none" stroke="white" strokeWidth="3" />
        <path d="M10 39l3 5 5-3-3 6 5 3-7 1-3 6-2-6-6-1 5-3z" fill="#a78bfa" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <g fill="currentColor">
        <path d="M26 7l4 3 5-1 2 5 5 2-1 5 3 4-3 4 1 5-5 2-2 5-5-1-4 3-4-3-5 1-2-5-5-2 1-5-3-4 3-4-1-5 5-2 2-5 5 1z" />
        <circle cx="30" cy="25" r="7" fill="white" />
        <path d="M48 34l3 2 4-1 2 4 4 2-1 4 2 3-3 3 1 4-4 2-2 4-4-1-3 2-3-2-4 1-2-4-4-2 1-4-2-3 3-3-1-4 4-2 2-4 4 1z" opacity=".7" />
      </g>
      <circle cx="48" cy="47" r="5" fill="white" />
    </svg>
  );
}

export default function LearningExperience() {
  return (
    <section className="learning-experience">
      <div className="learning-inner">

        {/* Left introduction */}
        <div className="learning-intro">
          <span className="learning-label">
            LEARNING EXPERIENCE
          </span>

          <h2>Learn Anytime, Anywhere</h2>

          <p>
            Our intuitive Learning Management System (LMS)
            provides a flexible and engaging learning experience.
            Access live classes, recorded sessions, projects,
            quizzes, and study resources anytime, from any device,
            so you can learn at your own pace.
          </p>

          <div className="learning-access">
            <div className="learning-access-line" />
            <strong>24/7</strong>
            <h3>Flexible Learning Access</h3>
          </div>
        </div>

        {/* Feature cards */}
        <div className="learning-cards">
          {features.map((feature) => (
            <article className="learning-card" key={feature.id}>
              <div className="learning-card-icon">
                <FeatureIcon type={feature.icon} />
              </div>

              <div className="learning-card-content">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
