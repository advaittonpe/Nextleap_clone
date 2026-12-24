
import "./IndustryProjects.css";
import { getContactPath } from "../../../utils/contactPath";

const projects = [
  {
    title: "AI Customer Support Assistant",
    tags: ["ChatGPT", "Prompt Engineering"],
    image: "/images/ai-customer-support.webp",
    linkText: "VIEW PROJECT",
  },
  {
    title: "AI Marketing Content Generator",
    tags: ["Claude", "Gemini"],
    image: "/images/ai-marketing.webp",
    linkText: "VIEW PROJECT",
  },
  {
    title: "AI Research Assistant",
    tags: ["Perplexity AI", "NotebookLM"],
    image: "/images/ai-research.webp",
    linkText: "VIEW PROJECT",
  },
];

export default function IndustryProjects() {
  return (
    <section className="ga-projects-section">
      <div className="ga-projects-container">
        <div className="ga-projects-heading">
          <h2>
            INDUSTRY <span>PROJECTS</span>
          </h2>

          <p>
            Build practical AI solutions inspired by real business challenges.
            Create an impressive AI portfolio through hands-on projects and
            complete a capstone project that demonstrates your ability to
            apply Generative AI in real-world scenarios.
          </p>
        </div>

        <div className="ga-projects-stack">
          {projects.map((project, index) => (
            <article
              className="ga-project-card"
              key={project.title}
              style={{ zIndex: index + 1 }}
            >
              <div className="ga-project-image">
                <img src={project.image} alt={project.title} />
              </div>

              <div className="ga-project-info">
                <div className="ga-project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <h3>{project.title}</h3>

                <a href={getContactPath()} className="ga-project-link">
                  {project.linkText}
                  <span>→</span>
                </a>

                <div className="ga-project-decoration" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
