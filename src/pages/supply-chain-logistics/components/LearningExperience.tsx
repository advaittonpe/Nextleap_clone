
import { useState } from "react";
import { Bot, FileText, Settings } from "lucide-react";
import "./LearningExperience.css";

const learningFeatures = [
  {
    title: "Live Expert-Led Sessions",
    description:
      "Clear explanations, worked calculations and real-world examples in every session.",
    icon: Bot,
  },
  {
    title: "Analytics Focus in Every Session",
    description:
      "Apply KPIs and methods to the topic you just learned, then track your progress.",
    icon: FileText,
  },
  {
    title: "Resources & Mobile Access",
    description:
      "Access course materials and the learning platform from any device.",
    icon: Settings,
  },
];

export default function LearningExperience() {
  const [activeCard, setActiveCard] = useState(0);

  return (
    <section className="sc-learning">
      <div className="sc-learning-container">
        <div className="sc-learning-left">
          <div className="sc-learning-intro">
            <span className="sc-learning-label">
              LEARNING EXPERIENCE
            </span>

            <h2>Weekend Classes Built Around Your Week</h2>

            <p>
              Classes run on Saturdays and Sundays, so you can learn
              alongside work. Each 3-hour session pairs core concepts
              with an analytics focus, and the platform keeps your
              materials in one place.
            </p>
          </div>

          <div className="sc-learning-duration">
            <div className="sc-learning-divider" />
            <h3>14</h3>
            <p>Weekends, Two Sessions Each</p>
          </div>
        </div>

        <div className="sc-learning-cards">
          {learningFeatures.map((feature, index) => {
            const Icon = feature.icon;
            const isActive = activeCard === index;

            return (
              <article
                key={feature.title}
                className={`sc-learning-card ${
                  isActive ? "sc-learning-card-dark" : ""
                }`}
                onMouseEnter={() => setActiveCard(index)}
                onFocus={() => setActiveCard(index)}
                tabIndex={0}
              >
                <div className="sc-learning-icon">
                  <Icon size={39} strokeWidth={2.5} />
                </div>

                <div className="sc-learning-card-content">
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
