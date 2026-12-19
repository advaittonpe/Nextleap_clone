
import {
  Bot,
  FileText,
  Settings,
} from "lucide-react";

import "./LearningExperienceSection.css";

const learningFeatures = [
  {
    title: "Live Expert-Led Sessions",
    description:
      "Concept-first teaching followed by a hands-on lab in every session.",
    icon: Bot,
    theme: "light",
  },
  {
    title: "Assignments & Progress Tracking",
    description:
      "Complete weekly assignments and monitor your progress through a personalised dashboard.",
    icon: FileText,
    theme: "light",
  },
  {
    title: "Projects, Resources & Mobile Access",
    description:
      "Submit projects, download learning materials and access the platform from any device.",
    icon: Settings,
    theme: "light",
  },
];

export default function LearningExperienceSection() {
  return (
    <section className="agentic-learning">
      <div className="agentic-learning-container">

        {/* Left content */}
        <div className="agentic-learning-left">

          <div className="agentic-learning-intro">
            <span className="agentic-learning-label">
              LEARNING EXPERIENCE
            </span>

            <h2>
              Live Weekend Classes, Built Around Your Week
            </h2>

            <p>
              Classes run on Saturdays and Sundays, so you can learn
              alongside work or study. Access labs, assignments,
              projects and resources through our Learning Management
              System.
            </p>
          </div>

          <div className="agentic-learning-stat">
            <div className="agentic-learning-stat-number">2</div>
            <h3>Live Sessions Every Weekend</h3>
          </div>

        </div>

        {/* Right feature cards */}
        <div className="agentic-learning-cards">

          {learningFeatures.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                className={`agentic-learning-card ${feature.theme}`}
                key={feature.title}
              >
                <div className="agentic-learning-icon">
                  <Icon size={39} strokeWidth={2.2} />
                </div>

                <div className="agentic-learning-card-content">
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>

                {feature.theme === "dark" && (
                  <div className="agentic-learning-orb">
                    <span />
                  </div>
                )}
              </article>
            );
          })}

        </div>
      </div>
    </section>
  );
}
