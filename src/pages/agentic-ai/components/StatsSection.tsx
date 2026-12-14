
import "./StatsSection.css";

const stats = [
  {
    number: "3.5",
    title: "Months",
    description: "Beginner to Advanced",
  },
  {
    number: "28",
    title: "Live Sessions",
    description: "2 sessions per weekend across 14 weekends",
  },
  {
    number: "8",
    title: "Modules",
    description: "From AI foundations to production deployment",
  },
  {
    number: "3",
    title: "Major Projects",
    description:
      "RAG agent, analytics dashboard and deployed multi-agent system",
  },
];

export default function StatsSection() {
  return (
    <section className="agentic-stats-section">
      <div className="agentic-stats-container">
        {stats.map((stat) => (
          <div className="agentic-stat-item" key={stat.title}>
            <h2>{stat.number}</h2>
            <h3>{stat.title}</h3>
            <p>{stat.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
