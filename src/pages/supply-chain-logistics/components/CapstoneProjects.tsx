import "./CapstoneProjects.css";

const projects = [
  {
    number: "01",
    tags: ["Mapping", "Benchmarking"],
    title: "Diagnose the Supply Chain",
    description:
      "Map the chain, find pain points and quantify gaps against industry benchmarks.",
    outcome: "Root causes with Fishbone, 5 Whys and Pareto",
    image: "/images/supply-chain-project-1.webp",
  },
  {
    number: "02",
    tags: ["Strategy", "Analytics"],
    title: "Apply Frameworks & Recommend",
    description:
      "Use at least five course frameworks, from procurement to inventory to risk.",
    outcome: "Prioritised, quantified recommendations",
    image: "/images/supply-chain-project-2.webp",
  },
  {
    number: "03",
    tags: ["ROI", "Presentation"],
    title: "Build the Business Case & Present",
    description:
      "Investment, savings, working capital impact, payback and 3-year NPV",
    outcome: "20-minute presentation and 10-minute Q&A",
    image: "/images/supply-chain-project-3.webp",
  },
];

export default function CapstoneProjects() {
  return (
    <section className="sc-capstone">
      <div className="sc-capstone-heading">
        <h2>
          YOUR CAPSTONE
          <span>PROJECT</span>
        </h2>

        <p>
          Work in a group of 4–5 on a real or realistic supply chain case,
          and present your findings as a professional supply chain
          consultant would.
        </p>
      </div>

      <div className="sc-capstone-projects">
        {projects.map((project, index) => (
          <article
            className="sc-capstone-card"
            key={project.number}
            style={{ zIndex: index + 1 }}
          >
            <div className="sc-capstone-image">
              <img src={project.image} alt={project.title} />
            </div>

            <div className="sc-capstone-info">
              <div className="sc-capstone-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <h3>{project.title}</h3>

              <p className="sc-capstone-description">
                {project.description}
              </p>

              <p className="sc-capstone-outcome">
                {project.outcome}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}