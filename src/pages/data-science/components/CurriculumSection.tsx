
import { useEffect, useState } from "react";
import "./CurriculumSection.css";

type Topic = {
  title: string;
  description: string;
};

type Week = {
  number: number;
  title: string;
  topics: Topic[];
  outcome: string;
};

type Module = {
  id: number;
  title: string;
  weeks: string;
  tool: string;
  weekContent: Week[];
};

const modules: Module[] = [
  {
    id: 1,
    title: "Introduction to Data Science",
    weeks: "Weeks 1–2",
    tool: "Foundations",
    weekContent: [
      {
        number: 1,
        title: "Data Science Basics",
        topics: [
          {
            title: "Data Science Overview",
            description:
              "What data science is, how it differs from analytics, and the roles in a modern data team.",
          },
          {
            title: "Introduction to Data",
            description:
              "Structured vs unstructured data, common data sources, data quality and key terminology.",
          },
        ],
        outcome:
          "Understand the fundamentals of data science and data types.",
      },
      {
        number: 2,
        title: "Data Science Workflow",
        topics: [
          {
            title: "Data Science Lifecycle",
            description:
              "Problem framing, data collection, cleaning, modelling, evaluation and deployment.",
          },
          {
            title: "Business Use Cases of Data Science",
            description:
              "Worked examples from retail, finance, healthcare, marketing and operations.",
          },
        ],
        outcome:
          "Understand how data science is applied in real-world scenarios.",
      },
    ],
  },
  {
    id: 2,
    title: "Advanced Excel",
    weeks: "Weeks 3–4",
    tool: "Excel",
    weekContent: [
      {
        number: 3,
        title: "Excel for Data Management",
        topics: [
          {
            title: "Introduction to Excel",
            description:
              "Interface, formulas, essential functions and best practices for structuring data.",
          },
          {
            title: "Data Manipulation and Management",
            description:
              "Sorting, filtering, removing duplicates, text functions and lookups (VLOOKUP / XLOOKUP).",
          },
        ],
        outcome: "Clean, organise and manage data efficiently using Excel.",
      },
      {
        number: 4,
        title: "Excel Data Visualization & Advanced Techniques",
        topics: [
          {
            title: "Data Visualization in Excel",
            description:
              "Charts, conditional formatting and sparklines that make numbers easy to read.",
          },
          {
            title: "Advanced Excel Techniques",
            description:
              "PivotTables, Pivot Charts, slicers, nested logical functions and summary reports.",
          },
        ],
        outcome: "Create meaningful reports and summaries using Excel.",
      },
    ],
  },
  {
    id: 3,
    title: "SQL",
    weeks: "Weeks 5–6",
    tool: "MySQL",
    weekContent: [
      {
        number: 5,
        title: "SQL Fundamentals",
        topics: [
          {
            title: "Introduction to SQL",
            description:
              "Databases, tables, keys and relationships; setting up and navigating MySQL.",
          },
          {
            title: "Basic SQL Commands",
            description:
              "SELECT, WHERE, ORDER BY, GROUP BY, HAVING and aggregate functions.",
          },
        ],
        outcome: "Retrieve and analyse data using basic SQL queries.",
      },
      {
        number: 6,
        title: "Advanced SQL",
        topics: [
          {
            title: "Advanced SQL Concepts",
            description:
              "Subqueries, CTEs and window functions for deeper analysis.",
          },
          {
            title: "SQL Joins & Conditional Logic",
            description:
              "INNER, LEFT, RIGHT joins and CASE WHEN to combine and classify data.",
          },
          {
            title: "Complex Queries & Doubt Session",
            description:
              "Multi-step business queries followed by a live doubt-clearing session.",
          },
        ],
        outcome: "Write complex queries to analyse data from multiple tables.",
      },
    ],
  },
  {
    id: 4,
    title: "Power BI",
    weeks: "Weeks 7–8",
    tool: "Power BI",
    weekContent: [
      {
        number: 7,
        title: "Power BI Fundamentals",
        topics: [
          {
            title: "Introduction to Power BI",
            description:
              "Power BI Desktop, the reporting workflow and core concepts.",
          },
          {
            title: "Data Import & Data Transformation",
            description:
              "Connect to sources, clean with Power Query and build relationships in the data model.",
          },
        ],
        outcome: "Prepare and model data in Power BI for reporting.",
      },
      {
        number: 8,
        title: "Power BI Reporting",
        topics: [
          {
            title: "Creating Reports and Dashboards",
            description:
              "Choosing visuals, slicers, filters and drill-through for interactive reports.",
          },
          {
            title: "DAX (Data Analysis Expressions)",
            description:
              "Measures, calculated columns and CALCULATE for KPIs and time-based metrics.",
          },
          {
            title: "Sharing and Collaboration",
            description:
              "Publish, share and collaborate on Power BI reports and dashboards.",
          },
        ],
        outcome: "Build interactive dashboards and share business insights using Power BI.",
      },
    ],
  },
  {
    id: 5,
    title: "Tableau",
    weeks: "Week 9",
    tool: "Tableau",
    weekContent: [
      {
        number: 9,
        title: "Tableau Data Visualization",
        topics: [
          {
            title: "Introduction to Tableau",
            description:
              "Workspace, dimensions vs measures and how Tableau thinks about data.",
          },
          {
            title: "Connecting to Data Sources",
            description:
              "Connect to Excel, CSV and databases; joins, relationships and extracts.",
          },
          {
            title: "Creating Visualizations",
            description:
              "Bar, line, map and scatter charts, calculated fields, filters and parameters.",
          },
          {
            title: "Dashboard Design Best Practice",
            description:
              "Layout, colour, interactivity and storytelling for clear dashboards.",
          },
        ],
        outcome: "Create professional dashboards using Tableau.",
      },
    ],
  },
  {
    id: 6,
    title: "Python for Data Analytics",
    weeks: "Weeks 10–12",
    tool: "Python",
    weekContent: [
      {
        number: 10,
        title: "Python Basics",
        topics: [
          {
            title: "Python Basics",
            description:
              "Setting up Python and Jupyter Notebook; writing and running your first scripts.",
          },
          {
            title: "Python Syntax & Data Types",
            description:
              "Variables, operators, conditions, loops and functions.",
          },
          {
            title: "Data Structures & NumPy",
            description:
              "Lists, tuples, dictionaries and NumPy arrays for numerical work.",
          },
        ],
        outcome: "Use Python for basic data handling and numerical analysis.",
      },
      {
        number: 11,
        title: "Python Data Analysis",
        topics: [
          {
            title: "Data Manipulation with Pandas",
            description:
              "DataFrames, cleaning, filtering, grouping, merging and handling missing values.",
          },
          {
            title: "Data Visualization using Python",
            description:
              "Charts with Matplotlib and Seaborn to explore and present findings.",
          },
        ],
        outcome: "Analyse and visualise data using Python libraries.",
      },
      {
        number: 12,
        title: "Statistical Analysis",
        topics: [
          {
            title: "Statistical Analysis",
            description:
              "Descriptive statistics, distributions, correlation and the basics of hypothesis testing.",
          },
        ],
        outcome: "Apply statistical concepts in data science.",
      },
    ],
  },
  {
    id: 7,
    title: "Machine Learning",
    weeks: "Weeks 13–14",
    tool: "Machine Learning",
    weekContent: [
      {
        number: 13,
        title: "Machine Learning Foundations",
        topics: [
          {
            title: "Introduction to AI & Machine Learning",
            description:
              "AI vs ML vs deep learning, types of learning and the model-building workflow with scikit-learn.",
          },
          {
            title: "Supervised Learning – Regression Models",
            description:
              "Linear and multiple regression, train/test split and measuring prediction error.",
          },
        ],
        outcome: "Understand machine learning concepts and regression models.",
      },
      {
        number: 14,
        title: "Machine Learning Models",
        topics: [
          {
            title: "Classification Models",
            description:
              "Logistic regression, decision trees and random forests for predicting categories.",
          },
          {
            title: "Unsupervised Learning",
            description:
              "Clustering (K-Means) and dimensionality reduction to find patterns without labels.",
          },
          {
            title: "Model Evaluation & Optimization",
            description:
              "Accuracy, precision, recall, cross-validation, overfitting and hyperparameter tuning.",
          },
        ],
        outcome: "Build and evaluate machine learning models for real-world problems.",
      },
    ],
  },
  {
    id: 8,
    title: "Deep Learning",
    weeks: "Weeks 15–16",
    tool: "Deep Learning",
    weekContent: [
      {
        number: 15,
        title: "Deep Learning Fundamentals",
        topics: [
          {
            title: "Deep Learning & Neural Networks",
            description:
              "Neurons, layers, activation functions, backpropagation and building your first neural network.",
          },
        ],
        outcome: "Understand neural networks and deep learning concepts.",
      },
      {
        number: 16,
        title: "Advanced Deep Learning",
        topics: [
          {
            title: "Convolutional Neural Networks (CNNs)",
            description:
              "How CNNs learn from images: convolution, pooling and image classification.",
          },
          {
            title: "Recurrent Neural Networks (RNNs)",
            description:
              "Modelling sequences such as time series and text with recurrent networks.",
          },
        ],
        outcome: "Apply deep learning techniques to real-world data.",
      },
    ],
  },
];

export default function CurriculumSection() {
  const [activeModule, setActiveModule] = useState(1);

  useEffect(() => {
    const elements = modules
      .map((module) => document.getElementById(`ds-module-${module.id}`))
      .filter((element): element is HTMLElement => element !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visibleEntries.length > 0) {
          const id = Number(
            visibleEntries[0].target.id.replace("ds-module-", "")
          );
          setActiveModule(id);
        }
      },
      {
        rootMargin: "-150px 0px -55% 0px",
        threshold: 0,
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const goToModule = (id: number) => {
    setActiveModule(id);

    document.getElementById(`ds-module-${id}`)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="ds-curriculum-section" id="curriculum">
      <div className="ds-curriculum-heading">
        <span className="ds-curriculum-label">CURRICULUM IN DETAIL</span>

        <h2>A Week-by-Week Curriculum</h2>

        <p>
          A 16-week path from data fundamentals to machine learning and deep
          learning. Pick a module on the left to see exactly what you will
          learn each week and what you will be able to do by the end of it.
        </p>
      </div>

      <div className="ds-curriculum-layout">
        <aside className="ds-curriculum-sidebar">
          <nav className="ds-curriculum-nav" aria-label="Curriculum modules">
            {modules.map((module) => (
              <button
                type="button"
                key={module.id}
                className={`ds-curriculum-nav-item ${
                  activeModule === module.id ? "active" : ""
                }`}
                onClick={() => goToModule(module.id)}
              >
                <span className="ds-curriculum-nav-number">
                  {module.id}
                </span>

                <span className="ds-curriculum-nav-text">
                  <strong>{module.title}</strong>
                  <small>{module.weeks}</small>
                </span>
              </button>
            ))}
          </nav>

          <button
            type="button"
            className="ds-curriculum-download"
            onClick={() => window.print()}
          >
            Download Full Curriculum <span>→</span>
          </button>
        </aside>

        <div className="ds-curriculum-content">
          {modules.map((module) => (
            <article
              className="ds-curriculum-module"
              id={`ds-module-${module.id}`}
              key={module.id}
            >
              <div className="ds-curriculum-module-header">
                <div>
                  <span className="ds-curriculum-module-meta">
                    Module {module.id} · {module.weeks}
                  </span>
                  <h3>{module.title}</h3>
                </div>

                <span className="ds-curriculum-tool">{module.tool}</span>
              </div>

              <div className="ds-curriculum-weeks">
                {module.weekContent.map((week) => (
                  <div className="ds-curriculum-week" key={week.number}>
                    <div className="ds-curriculum-week-heading">
                      <span className="ds-curriculum-week-label">
                        Week {week.number}
                      </span>
                      <h4>{week.title}</h4>
                    </div>

                    <div className="ds-curriculum-topics">
                      {week.topics.map((topic) => (
                        <div className="ds-curriculum-topic" key={topic.title}>
                          <span className="ds-curriculum-topic-icon" />
                          <div>
                            <h5>{topic.title}</h5>
                            <p>{topic.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="ds-curriculum-outcome">
                      <span className="ds-curriculum-outcome-icon">◎</span>
                      <p>
                        <strong>Week {week.number} outcome:</strong>{" "}
                        {week.outcome}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
