
import { useState } from "react";
import "./IndustryProjects.css";
import { getContactPath } from "../../../utils/contactPath";

const projects = [
  {
    id: 1,
    title: "Customer Churn Prediction",
    tags: ["Machine Learning", "Python"],
    image: "/images/project-customer.webp",
    action: "VIEW PROJECT",
  },
  {
    id: 2,
    title: "Sales Forecasting using Machine Learning",
    tags: ["Forecasting", "AI"],
    image: "/images/project-sales.webp",
    action: "VIEW PROJECT",
  },
  {
    id: 3,
    title: "Intelligent Recommendation Engine",
    tags: ["AI", "Recommendation System"],
    image: "/images/project-capstone.webp",
    action: "EXPLORE PROJECT",
  },
];

export default function IndustryProjects() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextProject = () => {
    setActiveIndex((current) => (current + 1) % projects.length);
  };

  const previousProject = () => {
    setActiveIndex(
      (current) => (current - 1 + projects.length) % projects.length
    );
  };

  return (
    <section className="ds-industry-section" id="industry-projects">
      <div className="ds-industry-container">

        {/* SECTION HEADING */}

        <div className="ds-industry-heading">
          <span className="ds-industry-eyebrow">
            PRACTICAL EXPERIENCE
          </span>

          <h2>
            INDUSTRY <span>PROJECTS</span>
          </h2>

          <p>
            Apply your data science and machine learning skills through
            real-world projects inspired by industry challenges. Build
            a professional portfolio and complete a capstone project
            that demonstrates your ability to solve business problems
            using AI and data-driven solutions.
          </p>
        </div>

        {/* PROJECT CAROUSEL */}

        <div className="ds-industry-carousel">
          <div className="ds-industry-track">
            {projects.map((project, index) => (
              <article
                key={project.id}
                className={`ds-industry-project ${
                  index === activeIndex ? "active" : ""
                }`}
                aria-hidden={index !== activeIndex}
              >
                {/* PROJECT IMAGE */}

                <div className="ds-industry-project-image">
                  <img src={project.image} alt={project.title} />
                </div>

                {/* PROJECT INFORMATION */}

                <div className="ds-industry-project-info">
                  <div className="ds-industry-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <h3>{project.title}</h3>

                  <a
                    href={getContactPath()}
                    className="ds-industry-project-link"
                    tabIndex={index === activeIndex ? 0 : -1}
                  >
                    {project.action} <span>→</span>
                  </a>

                  <div className="ds-industry-decoration" />
                </div>
              </article>
            ))}
          </div>

          {/* NAVIGATION ARROWS */}

          <button
            type="button"
            className="ds-industry-arrow ds-industry-arrow-left"
            onClick={previousProject}
            aria-label="Previous project"
          >
            ←
          </button>

          <button
            type="button"
            className="ds-industry-arrow ds-industry-arrow-right"
            onClick={nextProject}
            aria-label="Next project"
          >
            →
          </button>
        </div>

        {/* CAROUSEL FOOTER */}

        <div className="ds-industry-footer">
          <span className="ds-industry-counter">
            0{activeIndex + 1} <span>/ 0{projects.length}</span>
          </span>

          <div className="ds-industry-progress">
            {projects.map((project, index) => (
              <button
                type="button"
                key={project.id}
                className={index === activeIndex ? "active" : ""}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show project ${index + 1}`}
              />
            ))}
          </div>

          <span className="ds-industry-footer-label">
            EXPLORE PROJECTS
          </span>
        </div>

      </div>
    </section>
  );
}
