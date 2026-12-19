
import "./IndustryProjects.css";

const projects = [
  {
    id: 1,
    image: "/images/cyber-project-1.webp",
    tags: ["Kali Linux", "Nmap"],
    title: "Network Security Assessment",
    link: "#",
  },
  {
    id: 2,
    image: "/images/cyber-project-2.webp",
    tags: ["Splunk", "SIEM"],
    title: "Threat Detection Dashboard",
    link: "#",
  },
  {
    id: 3,
    image: "/images/cyber-project-3.webp",
    tags: ["Capstone", "Portfolio"],
    title: "End-to-End Cyber Security Capstone Project",
    link: "#",
  },
];

export default function IndustryProjects() {
  return (
    <section className="cyber-projects">
      <div className="cyber-projects-heading">
        <h2>
          INDUSTRY <span>PROJECTS</span>
        </h2>

        <p>
          Gain hands-on cyber security experience through practical projects
          inspired by real-world security challenges. Build a professional
          portfolio and complete an end-to-end capstone project that
          demonstrates your ability to identify threats, secure systems,
          and respond to cyber incidents.
        </p>
      </div>

      <div className="cyber-projects-list">
        {projects.map((project) => (
          <article
            className="cyber-project-card"
            key={project.id}
            style={{ zIndex: project.id }}
          >
            <div className="cyber-project-image">
              <img src={project.image} alt={project.title} />
            </div>

            <div className="cyber-project-info">
              <div className="cyber-project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <h3>{project.title}</h3>

              <a href={project.link} className="cyber-project-link">
                EXPLORE PROJECT <span>→</span>
              </a>

              <div className="cyber-project-wave" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
