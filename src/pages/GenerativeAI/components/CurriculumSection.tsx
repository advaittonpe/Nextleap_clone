
import { useEffect, useState } from "react";
import "./CurriculumSection.css";

type Topic = {
  title: string;
  description: string;
};

type Week = {
  week: number;
  title: string;
  topics: Topic[];
  outcome: string;
};

type Module = {
  id: number;
  title: string;
  range: string;
  tag: string;
  weeks: Week[];
};

const modules: Module[] = [
  {
    id: 1,
    title: "Introduction to Data Science & Gen AI",
    range: "Weeks 1–2",
    tag: "Foundations",
    weeks: [
      {
        week: 1,
        title: "Data Science & Gen AI Basics",
        topics: [
          {
            title: "Data Analytics and Data Science Overview",
            description:
              "What analytics and data science are, how they differ, and the roles in a modern data and AI team.",
          },
          {
            title: "Introduction to Data",
            description:
              "Structured vs unstructured data, common data sources, data quality and key terminology.",
          },
        ],
        outcome: "Understand the fundamentals of data science and Gen AI.",
      },
      {
        week: 2,
        title: "Gen AI Workflow",
        topics: [
          {
            title: "Gen AI Lifecycle",
            description:
              "From problem framing and data preparation to model selection, evaluation and deployment.",
          },
          {
            title: "Business Use Cases of Gen AI",
            description:
              "Real examples in content creation, customer support, analytics, coding and automation.",
          },
          {
            title: "Basic Introduction of Gen AI",
            description:
              "What generative models are, what they can and cannot do, and how people use them today.",
          },
        ],
        outcome: "Understand how Gen AI is applied in real-world scenarios.",
      },
    ],
  },
  {
    id: 2,
    title: "Advanced Excel",
    range: "Weeks 3–4",
    tag: "Excel",
    weeks: [
      {
        week: 3,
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
        week: 4,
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
    range: "Weeks 5–6",
    tag: "MySQL",
    weeks: [
      {
        week: 5,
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
        week: 6,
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
    range: "Weeks 7–8",
    tag: "Power BI",
    weeks: [
      {
        week: 7,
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
        week: 8,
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
              "Publish to Power BI Service, workspaces, access and scheduled refresh.",
          },
        ],
        outcome: "Build and share interactive dashboards.",
      },
    ],
  },
  {
    id: 5,
    title: "Tableau",
    range: "Week 9",
    tag: "Tableau",
    weeks: [
      {
        week: 9,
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
    range: "Weeks 10–12",
    tag: "Python",
    weeks: [
      {
        week: 10,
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
        week: 11,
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
        week: 12,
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
    range: "Weeks 13–14",
    tag: "Machine Learning",
    weeks: [
      {
        week: 13,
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
        week: 14,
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
        outcome: "Build and evaluate machine learning models.",
      },
    ],
  },
  {
    id: 8,
    title: "Deep Learning",
    range: "Weeks 15–16",
    tag: "Deep Learning",
    weeks: [
      {
        week: 15,
        title: "Deep Learning Foundations",
        topics: [
          {
            title: "Deep Learning & Neural Networks",
            description:
              "Neurons, layers, activation functions, backpropagation and building your first neural network.",
          },
        ],
        outcome: "Understand deep learning concepts.",
      },
      {
        week: 16,
        title: "Advanced Deep Learning",
        topics: [
          {
            title: "CNNs for Image Processing",
            description:
              "How CNNs learn from images: convolution, pooling and image classification.",
          },
          {
            title: "RNNs for Sequential Data",
            description:
              "Modelling sequences such as time series and text with recurrent networks.",
          },
        ],
        outcome: "Apply deep learning techniques.",
      },
    ],
  },
  {
    id: 9,
    title: "Generative AI",
    range: "Weeks 17–18",
    tag: "Gen AI",
    weeks: [
      {
        week: 17,
        title: "Generative AI Foundations",
        topics: [
          {
            title: "Introduction to Generative AI",
            description:
              "How generative AI creates text, images and code, and where it fits within AI and machine learning.",
          },
          {
            title: "Foundations of Generative Models",
            description:
              "Core ideas behind generative models: probability, latent representations, autoencoders and sampling.",
          },
        ],
        outcome: "Understand Generative AI basics.",
      },
      {
        week: 18,
        title: "GANs & LLMs",
        topics: [
          {
            title: "Generative Adversarial Networks (GANs)",
            description:
              "Generator and discriminator networks, training dynamics and generating realistic images.",
          },
          {
            title: "Transformer Models & LLMs",
            description:
              "Attention, transformer architecture, tokens and embeddings, and how large language models work.",
          },
        ],
        outcome: "Work with modern generative architectures.",
      },
    ],
  },
  {
    id: 10,
    title: "Generative AI Applications",
    range: "Weeks 19–20",
    tag: "LLM Apps",
    weeks: [
      {
        week: 19,
        title: "LLM Applications",
        topics: [
          {
            title: "Fine-Tuning & Deployment of LLMs",
            description:
              "Adapting pre-trained models to your data, then serving them through APIs and apps.",
          },
          {
            title: "RAG",
            description:
              "Retrieval-Augmented Generation: embeddings, vector databases and grounding answers in your own documents.",
          },
          {
            title: "Multimodal AI",
            description:
              "Working with text, images and audio together in a single AI workflow.",
          },
        ],
        outcome: "Build production-ready GenAI systems.",
      },
      {
        week: 20,
        title: "Ethics & Capstone",
        topics: [
          {
            title: "Ethical Considerations & Challenges",
            description:
              "Bias, hallucinations, privacy, copyright and responsible AI practices.",
          },
          {
            title: "Capstone Project",
            description:
              "Design, build and present an end-to-end GenAI project for your portfolio.",
          },
        ],
        outcome: "Deliver an end-to-end GenAI project.",
      },
    ],
  },
];

export default function CurriculumSection() {
  const [activeModule, setActiveModule] = useState(1);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveModule(Number(entry.target.getAttribute("data-module")));
          }
        });
      },
      {
        rootMargin: "-120px 0px -60% 0px",
        threshold: 0,
      }
    );

    const cards = document.querySelectorAll(".ga-curriculum-module");

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  const goToModule = (id: number) => {
    setActiveModule(id);

    document.getElementById(`ga-module-${id}`)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const downloadCurriculum = () => {
    window.print();
  };

  return (
    <section className="ga-curriculum-section">
      <div className="ga-curriculum-heading">
        <span className="ga-curriculum-label">CURRICULUM IN DETAIL</span>
        <h2>A Week-by-Week Curriculum</h2>
        <p>
          A 20-week path from data fundamentals to machine learning, deep
          learning and production-ready Generative AI. Pick a module on the
          left to see exactly what you will learn each week and what you will
          be able to do by the end of it.
        </p>
      </div>

      <div className="ga-curriculum-layout">
        <aside className="ga-curriculum-sidebar">
          <div className="ga-curriculum-nav">
            {modules.map((module) => (
              <button
                key={module.id}
                className={`ga-curriculum-nav-item ${
                  activeModule === module.id ? "active" : ""
                }`}
                onClick={() => goToModule(module.id)}
              >
                <span className="ga-curriculum-nav-number">
                  {module.id}
                </span>

                <span className="ga-curriculum-nav-text">
                  <strong>{module.title}</strong>
                  <small>{module.range}</small>
                </span>
              </button>
            ))}
          </div>

          <button
            className="ga-curriculum-download"
            onClick={downloadCurriculum}
          >
            Download Full Curriculum <span>→</span>
          </button>
        </aside>

        <div className="ga-curriculum-content">
          {modules.map((module) => (
            <article
              className="ga-curriculum-module"
              id={`ga-module-${module.id}`}
              data-module={module.id}
              key={module.id}
            >
              <div className="ga-curriculum-module-header">
                <div>
                  <span className="ga-curriculum-module-meta">
                    Module {module.id} · {module.range}
                  </span>
                  <h3>{module.title}</h3>
                </div>

                <span className="ga-curriculum-tag">{module.tag}</span>
              </div>

              {module.weeks.map((week) => (
                <div className="ga-curriculum-week" key={week.week}>
                  <div className="ga-curriculum-week-heading">
                    <span className="ga-curriculum-week-number">
                      Week {week.week}
                    </span>
                    <h4>{week.title}</h4>
                  </div>

                  <div className="ga-curriculum-topics">
                    {week.topics.map((topic) => (
                      <div className="ga-curriculum-topic" key={topic.title}>
                        <span className="ga-curriculum-topic-dot" />
                        <div>
                          <h5>{topic.title}</h5>
                          <p>{topic.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="ga-curriculum-outcome">
                    <span className="ga-curriculum-outcome-icon">◎</span>
                    <p>
                      <strong>Week {week.week} outcome:</strong>{" "}
                      {week.outcome}
                    </p>
                  </div>
                </div>
              ))}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
