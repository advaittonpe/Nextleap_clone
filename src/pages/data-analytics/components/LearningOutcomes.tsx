
import "./LearningOutcomes.css";

const outcomes = [
  {
    number: "1",
    title: "Data Analysis Essentials",
    description:
      "Gain hands-on experience with Microsoft Excel, SQL, Python, and Google Sheets to collect, clean, analyse, and manage business data efficiently.",
  },
  {
    number: "2",
    title: "Business Intelligence Tools",
    description:
      "Create interactive dashboards and impactful reports using Power BI and Tableau to transform complex data into meaningful business insights.",
  },
  {
    number: "3",
    title: "AI-Powered Productivity",
    description:
      "Learn to use ChatGPT and modern AI tools to automate workflows, enhance analysis, generate insights, and improve everyday productivity.",
  },
];

export default function LearningOutcomes() {
  return (
    <section className="learning-outcomes-section">
      <div className="learning-outcomes-container">
        <div className="learning-outcomes-card">
          {outcomes.map((outcome) => (
            <div className="learning-outcome" key={outcome.number}>
              <span className="learning-outcome-number">
                {outcome.number}
              </span>

              <h3>{outcome.title}</h3>

              <p>{outcome.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
