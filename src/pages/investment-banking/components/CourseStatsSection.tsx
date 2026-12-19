
import "./CourseStatsSection.css";

const stats = [
  {
    number: "3.5",
    title: "Months",
    description: "Starting 5 December 2026",
  },
  {
    number: "28",
    title: "Weekend Sessions",
    description: "3–4 hours each: lecture, live modelling and case discussion",
  },
  {
    number: "4",
    title: "Core Models",
    description: "DCF, trading comps, 3-statement and LBO",
  },
  {
    number: "1",
    title: "Capstone Deal",
    description: "A live M&A or IPO simulation from mandate to pitch",
  },
];

export default function CourseStatsSection() {
  return (
    <section className="ib-stats-section">
      <div className="ib-stats-container">
        {stats.map((stat) => (
          <div className="ib-stat-item" key={stat.title}>
            <div className="ib-stat-number">{stat.number}</div>
            <h3>{stat.title}</h3>
            <p>{stat.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
