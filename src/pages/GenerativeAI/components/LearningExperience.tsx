
import {
  Bot,
  FileText,
  Settings,
} from "lucide-react";

import "./LearningExperience.css";

const learningFeatures = [
  {
    title: "Live Classes & On-Demand Learning",
    description:
      "Attend live mentor-led AI sessions or revisit recorded lessons anytime to strengthen your understanding of prompt engineering, LLMs, and Generative AI tools.",
    icon: Bot,
    dark: true,
  },
  {
    title: "Interactive AI Exercises & Progress Tracking",
    description:
      "Complete practical AI assignments, quizzes, and hands-on exercises while tracking your learning journey through a personalised learner dashboard.",
    icon: FileText,
    dark: false,
  },
  {
    title: "Projects, Resources & Mobile Learning",
    description:
      "Submit AI projects, download learning resources, explore prompt libraries, and continue learning seamlessly across desktop and mobile devices.",
    icon: Settings,
    dark: false,
  },
];

export default function LearningExperience() {
  return (
    <section className="ga-learning-section">
      <div className="ga-learning-container">
        <div className="ga-learning-intro">
          <span className="ga-learning-label">
            LEARNING EXPERIENCE (LMS)
          </span>

          <h2>
            Flexible AI Learning That Fits Your Schedule
          </h2>

          <p>
            Learn Generative AI at your own pace through our interactive
            Learning Management System. Access live sessions, recorded
            lessons, AI exercises, practical assignments, and project
            resources from anywhere using your desktop, tablet, or mobile
            device.
          </p>

          <div className="ga-learning-access">
            <div className="ga-learning-access-line">
              <span />
            </div>

            <h3>24/7</h3>
            <h4>Access to Your AI Learning Platform</h4>
          </div>
        </div>

        <div className="ga-learning-cards">
          {learningFeatures.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                className={`ga-learning-card ${
                  feature.dark ? "dark-card" : "light-card"
                }`}
                key={feature.title}
              >
                <div className="ga-learning-icon">
                  <Icon size={42} strokeWidth={2.3} />
                </div>

                <div className="ga-learning-card-content">
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>

                {feature.dark && (
                  <div className="ga-learning-decoration" />
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
