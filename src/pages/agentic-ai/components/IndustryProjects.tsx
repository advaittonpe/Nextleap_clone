
import "./IndustryProjects.css";

const projects = [
  {
    id: 1,
    tags: ["RAG", "RAGAs"],
    title: "Mid-Course Project: RAG Q&A Agent with RAGAs Evaluation",
    session: "Session 20 · 7 Feb 2027",
    image: "/images/agentic-project-1.webp",
    alt: "Developer working on a computer with analytics dashboards",
  },
  {
    id: 2,
    tags: ["Plotly", "Streamlit"],
    title: "Agent Analytics Dashboard with 6+ Charts",
    session: "Session 26 · 28 Feb 2027",
    image: "/images/agentic-project-2.webp",
    alt: "Analytics dashboard with multiple data visualisations",
  },
  {
    id: 3,
    tags: ["FastAPI", "Docker"],
    title: "Final Project: End-to-End Multi-Agent System",
    session: "Session 28 · 7 Mar 2027",
    image: "/images/agentic-project-3.webp",
    alt: "Laptop displaying a performance analytics dashboard",
  },
];

export default function IndustryProjects() {
  return (
    <section className="agentic-projects-section">
      <div className="agentic-projects-container">
        {/* SECTION INTRO */}

        <div className="agentic-projects-intro">
          <h2>
            <span>HANDS-ON</span>
            <span className="agentic-projects-blue">PROJECTS</span>
          </h2>

          <p>
            Build a portfolio that proves you can ship. You'll create a
            production-quality RAG agent, an analytics dashboard on real
            agent data, and a deployed multi-agent system.
          </p>
        </div>

        {/* STICKY PROJECT CARDS */}

        <div className="agentic-projects-stack">
          {projects.map((project) => (
            <article
              className="agentic-project-card"
              key={project.id}
            >
              <div className="agentic-project-image">
                <img
                  src={project.image}
                  alt={project.alt}
                  loading="lazy"
                />
              </div>

              <div className="agentic-project-info">
                <div className="agentic-project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <h3>{project.title}</h3>

                <div className="agentic-project-session">
                  {project.session}
                </div>

                <div className="agentic-project-decoration" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
