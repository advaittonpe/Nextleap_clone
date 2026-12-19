
import { Bot, FileText, Settings } from "lucide-react";
import "./LearningExperienceSection.css";

const learningCards = [
  {
    title: "Live Modelling",
    description:
      "Build each model step by step alongside your instructor, on live market data.",
    icon: Bot,
    type: "dark",
  },
  {
    title: "Case Discussions & Quizzes",
    description:
      "Discuss real deals, test your understanding with quizzes and track your progress.",
    icon: FileText,
    type: "light",
  },
  {
    title: "Templates, Resources & Mobile Access",
    description:
      "Download Excel templates and learning materials and access the platform from any device.",
    icon: Settings,
    type: "light",
  },
];

export default function LearningExperienceSection() {
  return (
    <section className="ib-learning-section">
      <div className="ib-learning-container">

        {/* LEFT CONTENT */}
        <div className="ib-learning-left">
          <div className="ib-learning-intro">
            <span className="ib-learning-label">
              LEARNING EXPERIENCE
            </span>

            <h2>
              Weekend Classes Built Around Your Week
            </h2>

            <p>
              Classes run on Saturdays and Sundays, so you can learn
              alongside work or study. Each 3–4 hour session blends
              instruction, live model building and case discussion.
            </p>
          </div>

          <div className="ib-learning-stat">
            <div className="ib-learning-stat-number">2</div>
            <h3>Sessions Every Weekend</h3>
          </div>
        </div>

        {/* RIGHT CARDS */}
        <div className="ib-learning-cards">
          {learningCards.map((card) => {
            const Icon = card.icon;

            return (
              <article
                className={`ib-learning-card ${card.type}`}
                key={card.title}
              >
                <div className="ib-learning-card-icon">
                  <Icon size={42} strokeWidth={2.5} />
                </div>

                <div className="ib-learning-card-content">
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>

                {card.type === "dark" && (
                  <div className="ib-learning-card-wave" />
                )}
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
