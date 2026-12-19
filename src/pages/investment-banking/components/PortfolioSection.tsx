
import "./PortfolioSection.css";

const projects = [
  {
    tags: ["DCF", "Comps", "LBO"],
    title: "Model Assignments: DCF, Comps, 3-Statement & LBO",
    description: "Built in Excel on live market data",
    image: "/images/ib-portfolio-models.webp",
  },
  {
    tags: ["Valuation", "Case Study"],
    title: "Mid-Course Case Study: Full Valuation of a Real Listed Company",
    description: "Apply valuation methods to a real-world company",
    image: "/images/ib-portfolio-valuation.webp",
  },
  {
    tags: ["M&A / IPO", "Pitchbook"],
    title: "Capstone: Live Deal Simulation from Mandate to Pitch",
    description: "Session 28",
    image: "/images/ib-portfolio-capstone.webp",
  },
];

export default function PortfolioSection() {
  return (
    <section className="ib-portfolio-section">
      <div className="ib-portfolio-container">
        <div className="ib-portfolio-heading">
          <h2>
            YOUR DEAL
            <span>PORTFOLIO</span>
          </h2>

          <p>
            Every session produces a deliverable. By the end you will have
            a portfolio of models, a full company valuation and a deal
            pitch to show employers.
          </p>
        </div>

        <div className="ib-portfolio-stack">
          {projects.map((project, index) => (
            <article
              className="ib-portfolio-card"
              key={project.title}
              style={{ zIndex: index + 1 }}
            >
              <div className="ib-portfolio-image">
                <img src={project.image} alt={project.title} />
              </div>

              <div className="ib-portfolio-info">
                <div className="ib-portfolio-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <h3>{project.title}</h3>

                <p>{project.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
