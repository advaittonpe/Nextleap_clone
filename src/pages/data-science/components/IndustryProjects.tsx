
import type { CSSProperties } from "react";
import "./IndustryProjects.css";
import { getContactPath } from "../../../utils/contactPath";

const projects = [
  {
    number: "01",
    title: "Customer Churn Prediction",
    tags: ["Machine Learning", "Python"],
    image: "/images/project-customer.webp",
    alt: "Laptop displaying data evaluation charts",
  },
  {
    number: "02",
    title: "Sales Forecasting using Machine Learning",
    tags: ["Forecasting", "AI"],
    image: "/images/project-sales.webp",
    alt: "Sales analytics charts displayed on a tablet",
  },
  {
    number: "03",
    title: "Intelligent Recommendation Engine",
    tags: ["AI", "Recommendation System"],
    image: "/images/project-capstone.webp",
    alt: "Professional analysing data on a tablet",
  },
];

export default function IndustryProjects() {
  return (
    <section
      className="ds-industry-projects"
      id="industry-projects"
    >
      <div className="ds-industry-container">

        {/* SECTION HEADING */}

        <header className="ds-industry-header">
          <h2>
            INDUSTRY <span>PROJECTS</span>
          </h2>

          <p>
            Apply your data science and machine learning skills through
            real-world projects inspired by industry challenges. Build
            an impressive portfolio and complete a comprehensive
            capstone project that showcases your ability to solve
            business problems using AI and data-driven solutions.
          </p>
        </header>

        {/* PROJECT CARDS */}

        <div className="ds-industry-project-list">
          {projects.map((project, index) => (
            <article
              className="ds-industry-project-card"
              key={project.number}
              style={
                {
                  "--project-index": index,
                } as CSSProperties
              }
            >
              {/* PROJECT IMAGE */}

              <div className="ds-industry-project-image">
                <img
                  src={project.image}
                  alt={project.alt}
                  loading="lazy"
                />

                
              </div>

              {/* PROJECT DETAILS */}

              <div className="ds-industry-project-info">

                <div className="ds-industry-project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <h3>{project.title}</h3>

                <a
                  href={getContactPath()}
                  className="ds-industry-project-link"
                >
                  VIEW PROJECT <span>→</span>
                </a>

                <div className="ds-industry-project-decoration" />

              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
