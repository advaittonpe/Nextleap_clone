
import { Gem, Award, Crown } from "lucide-react";
import "./AssessmentSection.css";

const assessmentItems = [
  {
    title: "Module Quizzes (4) · 20%",
    description:
      "MCQ and open-ended questions after every two modules.",
    icon: Gem,
  },
  {
    title: "Model Assignments (4) · 25%",
    description:
      "DCF, comps, LBO and 3-statement models submitted after key modelling sessions.",
    icon: Award,
  },
  {
    title: "Mid-Course Case Study · 20%",
    description:
      "A full valuation of a real listed company, due in Session 13.",
    icon: Crown,
  },
  {
    title: "Capstone Deal Simulation · 25%",
    description:
      "A live M&A or IPO deal from mandate to pitch in Session 28.",
    icon: Gem,
  },
  {
    title: "Class Participation · 10%",
    description:
      "Case discussions, peer teaching and quality of Q&A across all sessions.",
    icon: Award,
  },
];

export default function AssessmentSection() {
  return (
    <section className="ib-assessment-section">
      <div className="ib-assessment-container">
        <div className="ib-assessment-left">
          <span className="ib-assessment-label">
            HOW YOU'RE ASSESSED
          </span>

          <h2>
            Assessment That Mirrors
            <br />
            Real IB Work
          </h2>

          <p>
            Your grade combines concept quizzes with the models and
            deal work you produce, so what you are assessed on is
            what you will show employers.
          </p>
        </div>

        <div className="ib-assessment-timeline">
          {assessmentItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <div className="ib-assessment-item" key={item.title}>
                <div
                  className={`ib-assessment-icon ${
                    index % 2 === 0 ? "blue" : "purple"
                  }`}
                >
                  <Icon size={25} strokeWidth={2.2} />
                </div>

                <div className="ib-assessment-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
