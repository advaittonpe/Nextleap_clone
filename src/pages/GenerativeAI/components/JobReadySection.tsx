
import "./JobReadySection.css";

const features = [
  "Beginner-Friendly Curriculum",
  "Hands-On AI Projects",
  "Live & Self-Paced Learning",
  "Industry-Led Training",
  "Career Support",
  "Industry-Recognised AI Certification",
];

const learningCards = [
  {
    title: "Hands-On AI Learning",
    description:
      "Build practical AI solutions through prompt engineering, automation workflows, AI-powered content creation, and industry-focused projects using leading Generative AI tools.",
    image: "/images/ai-learning-sphere.webp",
    className: "genai-job-ready-card-blue",
  },
  {
    title: "Career-Ready AI Skills",
    description:
      "Develop in-demand skills in Large Language Models (LLMs), AI productivity, prompt optimisation, and responsible AI while receiving personalised career guidance, portfolio support, and interview preparation.",
    image: "/images/ai-career-sphere.webp",
    className: "genai-job-ready-card-peach",
  },
];

export default function JobReadySection() {
  return (
    <section className="genai-job-ready-section">
      <div className="genai-job-ready-container">
        {/* LEFT CONTENT */}
        <div className="genai-job-ready-left">
          <h3 className="genai-job-ready-intro">
            Build practical AI skills, automate workflows, and confidently
            apply Generative AI in real business environments.
          </h3>

          <p className="genai-job-ready-description">
            Our Online Generative AI Course is designed for beginners and
            professionals who want to understand how modern AI works and
            apply it across business, marketing, development, research, and
            productivity. Through hands-on projects, expert mentorship, and
            real-world applications, you'll master today's leading AI
            technologies and workflows.
          </p>

          <div className="genai-job-ready-features">
            {features.map((feature) => (
              <div className="genai-job-ready-feature" key={feature}>
                <span className="genai-job-ready-bullet" />
                <span>{feature}</span>
              </div>
            ))}
          </div>

          <a href="#curriculum" className="genai-job-ready-button">
            Download Curriculum <span>→</span>
          </a>
        </div>

        {/* RIGHT CONTENT */}
        <div className="genai-job-ready-right">
          <h2>Learn AI That Solves Real Business Problems</h2>

          <div className="genai-job-ready-cards">
            {learningCards.map((card) => (
              <article
                className={`genai-job-ready-card ${card.className}`}
                key={card.title}
              >
                <div className="genai-job-ready-card-image">
                  <img src={card.image} alt="" />
                </div>

                <h3>{card.title}</h3>

                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
