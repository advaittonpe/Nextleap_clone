
import { Bot, FileText, Settings } from "lucide-react";
import { useState } from "react";
import "./LearningExperience.css";

const features = [
  {
    icon: Bot,
    title: "Live Classes & Recorded Sessions",
    description:
      "Join expert-led live cyber security classes or revisit recorded sessions whenever you need additional practice and revision.",
  },
  {
    icon: FileText,
    title: "Interactive Cyber Labs & Progress Tracking",
    description:
      "Complete hands-on cyber labs, practical assignments, quizzes, and assessments while monitoring your performance through a personalised learner dashboard.",
  },
  {
    icon: Settings,
    title: "Resources, Projects & Mobile Learning",
    description:
      "Download study materials, submit cyber security projects, access learning resources, and continue your training seamlessly across desktop and mobile devices.",
  },
];

export default function LearningExperience() {
  const [activeCard, setActiveCard] = useState(0);

  return (
    <section className="cyber-learning">
      <div className="cyber-learning-container">

        <div className="cyber-learning-intro">
          <span className="cyber-learning-label">
            LEARNING EXPERIENCE
          </span>

          <h2>Learn Anytime with Our Interactive LMS</h2>

          <p>
            Our interactive Learning Management System (LMS) makes it
            easy to develop cyber security skills from anywhere. Access
            live classes, recorded sessions, virtual labs, assignments,
            quizzes, and downloadable resources while tracking your
            learning progress at your own pace.
          </p>

          <div className="cyber-learning-stat">
            <div className="cyber-learning-stat-line" />
            <h3>24/7</h3>
            <p>Access to Learning Platform</p>
          </div>
        </div>

        <div className="cyber-learning-cards">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isActive = activeCard === index;

            return (
              <article
                key={feature.title}
                className={`cyber-learning-card ${
                  isActive ? "active" : ""
                }`}
                onMouseEnter={() => setActiveCard(index)}
                onFocus={() => setActiveCard(index)}
                tabIndex={0}
              >
                <div className="cyber-learning-card-icon">
                  <Icon size={43} strokeWidth={2.5} />
                </div>

                <div className="cyber-learning-card-content">
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>

                <div className="cyber-learning-card-orb" />
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
