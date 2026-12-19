
import "./StatsSection.css";

const stats = [
  {
    number: "3.5",
    title: "Months",
    description: "5 Dec 2026 – 7 Mar 2027",
  },
  {
    number: "28",
    title: "Weekend Sessions",
    description: "3 hours each, Saturday and Sunday",
  },
  {
    number: "84",
    title: "Contact Hours",
    description: "Live, instructor-led learning",
  },
  {
    number: "14",
    title: "Modules",
    description: "Procurement to supply chain finance",
  },
];

export default function StatsSection() {
  return (
    <section className="scl-stats-section">
      <div className="scl-stats-container">
        {stats.map((stat) => (
          <div className="scl-stat-item" key={stat.title}>
            <div className="scl-stat-number">{stat.number}</div>

            <h3>{stat.title}</h3>

            <p>{stat.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
