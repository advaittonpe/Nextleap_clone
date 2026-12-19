
import {
  Gem,
  Award,
  Crown,
  ShieldCheck,
} from "lucide-react";

import "./AssessmentSection.css";

const assessments = [
  {
    title: "Weekly Assignments",
    percentage: "25%",
    description:
      "Hands-on coding tasks from each session's lab, due after each module.",
    icon: Gem,
    color: "blue",
  },
  {
    title: "Mid-Course Project",
    percentage: "25%",
    description:
      "A production-quality RAG Q&A agent with RAGAs evaluation.",
    icon: Award,
    color: "purple",
  },
  {
    title: "Analytics Dashboard",
    percentage: "20%",
    description:
      "A Plotly or Streamlit dashboard covering metrics from Modules 1–7.",
    icon: Crown,
    color: "lavender",
  },
  {
    title: "Final Project",
    percentage: "25%",
    description:
      "An end-to-end multi-agent system deployed as FastAPI and Docker.",
    icon: Gem,
    color: "blue",
  },
  {
    title: "Class Participation",
    percentage: "5%",
    description:
      "In-class labs, peer feedback and discussion contribution.",
    icon: ShieldCheck,
    color: "purple",
  },
];

export default function AssessmentSection() {
  return (
    <section className="agentic-assessment">
      <div className="agentic-assessment-container">

        {/* LEFT INTRODUCTION */}

        <div className="agentic-assessment-left">
          <span className="agentic-assessment-label">
            HOW YOU'RE ASSESSED
          </span>

          <h2>
            Assessment That Mirrors
            <br />
            Real Work
          </h2>

          <p>
            Your grade comes from practical work, not exams.
            Each assessment is something you could show an employer.
          </p>
        </div>

        {/* RIGHT TIMELINE */}

        <div className="agentic-assessment-right">
          <div className="agentic-assessment-timeline">

            {assessments.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  className="agentic-assessment-item"
                  key={item.title}
                >
                  <div
                    className={`agentic-assessment-icon ${item.color}`}
                  >
                    <Icon size={25} strokeWidth={1.8} />
                  </div>

                  <div className="agentic-assessment-content">
                    <h3>
                      {item.title}
                      <span> · {item.percentage}</span>
                    </h3>

                    <p>{item.description}</p>
                  </div>
                </div>
              );
            })}

          </div>
        </div>

      </div>
    </section>
  );
}
