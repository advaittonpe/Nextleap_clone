
import { useEffect, useState } from "react";
import "./CurriculumSection.css";

const modules = [
  {
    id: 1,
    title: "Introduction to Data Analytics",
    weeks: "Weeks 1–2",
    tag: "Foundations",
    lessons: [
      {
        week: "Week 1",
        title: "Data Analytics Basics",
        topics: [
          {
            title: "Data Analytics Overview",
            description:
              "What analytics is, the four types (descriptive, diagnostic, predictive, prescriptive) and the roles in a data team.",
          },
          {
            title: "Introduction to Data",
            description:
              "Structured vs unstructured data, common data sources, data quality and key terminology.",
          },
        ],
        outcome:
          "Understand the fundamentals of data analytics and different types of data.",
      },
      {
        week: "Week 2",
        title: "Data Analytics Workflow",
        topics: [
          {
            title: "Data Analytics Process",
            description:
              "The end-to-end cycle: ask, collect, clean, analyse, visualise and communicate.",
          },
          {
            title: "Business Use Cases of Data Analytics",
            description:
              "Worked examples from sales, marketing, finance, HR and operations.",
          },
        ],
        outcome:
          "Understand how data analytics is applied in real business scenarios.",
      },
    ],
  },
  {
    id: 2,
    title: "Advanced Excel",
    weeks: "Weeks 3–4",
    tag: "Excel",
    lessons: [
      {
        week: "Week 3",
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
        outcome:
          "Clean, organise and manage data efficiently using Excel.",
      },
      {
        week: "Week 4",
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
        outcome:
          "Visualise data and use advanced Excel techniques to create meaningful reports.",
      },
    ],
  },
  {
    id: 3,
    title: "SQL",
    weeks: "Weeks 5–6",
    tag: "MySQL",
    lessons: [
      {
        week: "Week 5",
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
        outcome:
          "Retrieve and analyse data using basic SQL queries.",
      },
      {
        week: "Week 6",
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
              "Multi-step business queries followed by a live doubt-clearing session.",
          },
        ],
        outcome:
          "Write complex queries to analyse data from multiple tables.",
      },
    ],
  },
  {
    id: 4,
    title: "Power BI",
    weeks: "Weeks 7–8",
    tag: "Power BI",
    lessons: [
      {
        week: "Week 7",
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
        outcome:
          "Prepare and model data in Power BI for reporting.",
      },
      {
        week: "Week 8",
        title: "Power BI Reporting",
        topics: [
          {
            title: "Creating Interactive Reports",
            description:
              "Choosing visuals, slicers, filters and drill-through for interactive reports.",
          },
          {
            title: "DAX Basics",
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
    weeks: "Week 9",
    tag: "Tableau",
    lessons: [
      {
        week: "Week 9",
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
              "Connect data sources and prepare data for visualisation.",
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
    weeks: "Weeks 10–11",
    tag: "Python",
    lessons: [
      {
        week: "Week 10",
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
        ],
        outcome:
          "Use Python for basic data handling and numerical analysis.",
      },
      {
        week: "Week 11",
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
        outcome:
          "Analyse and visualise data using Python libraries.",
      },
    ],
  },
  {
    id: 7,
    title: "Statistics & Program Completion",
    weeks: "Week 12",
    tag: "Statistics",
    lessons: [
      {
        week: "Week 12",
        title: "Statistical Analysis",
        topics: [
          {
            title: "Statistical Analysis",
            description:
              "Descriptive statistics, distributions, correlation and the basics of hypothesis testing.",
          },
        ],
        outcome:
          "Apply statistical concepts to support data-driven decisions.",
      },
    ],
  },
];

export default function CurriculumSection() {
  const [activeModule, setActiveModule] = useState(1);

  // Automatically highlight the module currently being viewed.
  useEffect(() => {
    const moduleElements = modules
      .map((module) =>
        document.getElementById(`curriculum-module-${module.id}`)
      )
      .filter((element): element is HTMLElement => element !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleModules = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visibleModules.length > 0) {
          const id = Number(
            visibleModules[0].target.id.replace(
              "curriculum-module-",
              ""
            )
          );

          setActiveModule(id);
        }
      },
      {
        root: null,
        rootMargin: "-120px 0px -65% 0px",
        threshold: 0,
      }
    );

    moduleElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  // Scroll to the selected module.
  const goToModule = (id: number) => {
    setActiveModule(id);

    document
      .getElementById(`curriculum-module-${id}`)
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  return (
    <section className="curriculum-section">
      <div className="curriculum-header">
        <span className="curriculum-label">
          CURRICULUM IN DETAIL
        </span>

        <h2>A Week-by-Week Curriculum</h2>

        <p>
          A 12-week, tool-by-tool learning path. Pick a module on the
          left to see exactly what you will learn each week and what
          you will be able to do by the end of it.
        </p>
      </div>

      <div className="curriculum-layout">
        {/* LEFT MODULE INDEX */}
        <aside className="curriculum-sidebar">
          <div className="curriculum-sidebar-inner">
            <nav className="curriculum-module-list">
              {modules.map((module) => (
                <button
                  type="button"
                  key={module.id}
                  className={`curriculum-nav-item ${
                    activeModule === module.id ? "active" : ""
                  }`}
                  onClick={() => goToModule(module.id)}
                >
                  <span className="curriculum-nav-number">
                    {module.id}
                  </span>

                  <span className="curriculum-nav-text">
                    <strong>{module.title}</strong>
                    <small>{module.weeks}</small>
                  </span>
                </button>
              ))}
            </nav>

            <button
              type="button"
              className="curriculum-download"
              onClick={() => window.print()}
            >
              Download Full Curriculum <span>→</span>
            </button>
          </div>
        </aside>

        {/* RIGHT MODULE CONTENT */}
        <div className="curriculum-content">
          {modules.map((module) => (
            <article
              className="curriculum-module-card"
              id={`curriculum-module-${module.id}`}
              key={module.id}
            >
              <div className="curriculum-module-header">
                <div>
                  <span className="curriculum-module-meta">
                    Module {module.id} · {module.weeks}
                  </span>

                  <h3>{module.title}</h3>
                </div>

                <span className="curriculum-module-tag">
                  {module.tag}
                </span>
              </div>

              <div className="curriculum-lessons">
                {module.lessons.map((lesson) => (
                  <div
                    className="curriculum-week"
                    key={lesson.week}
                  >
                    <div className="curriculum-week-heading">
                      <span className="curriculum-week-label">
                        {lesson.week}
                      </span>

                      <h4>{lesson.title}</h4>
                    </div>

                    <div className="curriculum-topics">
                      {lesson.topics.map((topic) => (
                        <div
                          className="curriculum-topic"
                          key={topic.title}
                        >
                          <span className="curriculum-topic-dot" />

                          <div>
                            <h5>{topic.title}</h5>
                            <p>{topic.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="curriculum-outcome">
                      <span className="curriculum-outcome-icon">
                        ◎
                      </span>

                      <p>
                        <strong>{lesson.week} outcome:</strong>{" "}
                        {lesson.outcome}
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
