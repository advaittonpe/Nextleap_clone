
import "./ToolsSection.css";

const tools = [
  {
    number: "1",
    title: "Python & Data Science Libraries",
    description:
      "Learn Python programming using Jupyter Notebook along with Pandas, NumPy, and Scikit-learn to analyse data, build machine learning models, and solve real-world problems.",
  },
  {
    number: "2",
    title: "Machine Learning & AI Tools",
    description:
      "Build intelligent solutions using TensorFlow, Scikit-learn, and modern AI tools while gaining practical experience with predictive modelling and AI applications.",
  },
  {
    number: "3",
    title: "Visualisation & Development Tools",
    description:
      "Create interactive dashboards with Power BI, manage data using SQL, collaborate with Git, and boost productivity using ChatGPT and AI-powered development tools.",
  },
];

export default function ToolsSection() {
  return (
    <section className="ds-tools-section">
      <div className="ds-tools-container">
        {tools.map((tool) => (
          <article className="ds-tools-item" key={tool.number}>
            <span className="ds-tools-number">{tool.number}</span>

            <h3>{tool.title}</h3>

            <p>{tool.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
