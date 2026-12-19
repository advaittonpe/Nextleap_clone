
import { Bot, FileText, Settings } from "lucide-react";
import "./MissionVision.css";

const cards = [
  {
    title: "Our Mission",
    description:
      "To make quality tech education accessible through practical, career-focused programmes that help learners build real-world skills and confidence.",
    icon: Bot,
  },
  {
    title: "Our Vision",
    description:
      "To become one of the UK's most trusted providers of career-focused learning, empowering individuals to thrive in an ever-changing digital world.",
    icon: FileText,
  },
  {
    title: "Why NextLeap Exists",
    description:
      "We close the gap between learning and employment by combining practical projects, expert mentorship, and personalised career guidance that prepare learners for real opportunities.",
    icon: Settings,
  },
];

export default function MissionVision() {
  return (
    <section className="about-purpose">
      <div className="about-purpose-container">
        <div className="about-purpose-left">
          <span className="about-purpose-label">
            MISSION, VISION &amp; PURPOSE
          </span>

          <h2>
            Driven by Purpose. Focused on Your Future.
          </h2>

          <p>
            Many learners complete courses without gaining the
            practical experience employers expect, while businesses
            continue to seek professionals who can apply their skills
            from day one. At NextLeap Educations, we bridge this gap
            through industry-led training, hands-on projects, and
            personalised career support that prepare learners for
            real-world opportunities.
          </p>

          <div className="about-purpose-stat">
            <strong>100%</strong>
            <span>Focused on Career-Ready Learning</span>
          </div>
        </div>

        <div className="about-purpose-cards">
          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <article className="about-purpose-card" key={card.title}>
                <div className="about-purpose-icon">
                  <Icon size={34} strokeWidth={2.2} />
                </div>

                <div className="about-purpose-card-content">
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>

                <div className="about-purpose-orb" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
