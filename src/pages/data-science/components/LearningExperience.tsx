
import { Bot, FileText, Settings } from "lucide-react";
import "./LearningExperience.css";

const learningFeatures = [
  {
    title: "Live & Recorded Classes",
    description:
      "Join expert-led live sessions or revisit recorded lectures whenever you need to reinforce concepts or catch up on missed classes.",
    icon: Bot,
  },
  {
    title: "Coding Practice & Progress Tracking",
    description:
      "Complete interactive coding exercises, quizzes, assessments, and monitor your learning journey through a personalised progress dashboard.",
    icon: FileText,
  },
  {
    title: "Projects, Resources & Mobile Access",
    description:
      "Submit projects, download study materials, collaborate on assignments, and access your learning platform seamlessly across desktop and mobile devices.",
    icon: Settings,
  },
];

export default function LearningExperience() {
  return (
    <section className="ds-learning-section">
      <div className="ds-learning-container">

        {/* LEFT CONTENT */}
        <div className="ds-learning-intro">
          <div className="ds-learning-heading">
            <span className="ds-learning-label">
              LEARNING EXPERIENCE (LMS)
            </span>

            <h2>Flexible Learning Built Around You</h2>

            <p>
              Learn at your own pace through our interactive Learning
              Management System (LMS). Access live and recorded sessions,
              coding exercises, assessments, projects, and study resources
              anytime, from anywhere, using your desktop or mobile device.
            </p>
          </div>

          {/* 24/7 HIGHLIGHT */}
          <div className="ds-learning-anytime">
            <div className="ds-learning-line"></div>
            <strong>24/7</strong>
            <span>Learn Anytime, Anywhere</span>
          </div>
        </div>

        {/* RIGHT FEATURE CARDS */}
        <div className="ds-learning-cards">
          {learningFeatures.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                className="ds-learning-card"
                key={feature.title}
              >
                <div className="ds-learning-card-icon">
                  <Icon size={36} strokeWidth={2.2} />
                </div>

                <div className="ds-learning-card-content">
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>

                <div className="ds-learning-card-decoration"></div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
