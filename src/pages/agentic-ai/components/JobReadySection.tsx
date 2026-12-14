
import "./JobReadySection.css";

const courseHighlights = [
  "3.5 Months, 28 Live Sessions",
  "Saturday & Sunday Schedule",
  "Basic to Intermediate Level",
  "8 Modules, Hands-On Labs",
  "Expert Mentorship",
  "Career Support",
];

const features = [
  {
    title: "Lab-Driven Learning",
    description:
      "Every session includes a hands-on lab and a deliverable, from your first API call to a deployed multi-agent system.",
    type: "lab",
  },
  {
    title: "Measure What You Build",
    description:
      "Track task completion rate, latency, cost, hallucination rate and RAGAS scores so your agents are reliable, not just impressive demos.",
    type: "measure",
  },
];

export default function JobReadySection() {
  return (
    <section className="agentic-overview">
      <div className="agentic-overview-container">
        <div className="agentic-overview-left">
          <h3>
            Learn to build AI systems that don't just answer questions,
            but plan, use tools, remember and act.
          </h3>

          <p className="agentic-overview-description">
            Our Online Agentic AI Course takes you from the foundations
            of AI to the practical, intermediate-level ability to design,
            build, instrument and deploy agentic systems. Every topic is
            taught conceptually first, reinforced with hands-on labs,
            and tracked with analytics metrics, so you learn to build
            agents and to measure and improve them.
          </p>

          <div className="agentic-overview-highlights">
            {courseHighlights.map((item) => (
              <div className="agentic-overview-highlight" key={item}>
                <span className="agentic-overview-bullet">◆</span>
                <span>{item}</span>
              </div>
            ))}
          </div>

          <a href="#curriculum" className="agentic-overview-button">
            Download Curriculum <span>→</span>
          </a>
        </div>

        <div className="agentic-overview-right">
          <h2>Become an Agentic AI Builder</h2>

          <div className="agentic-overview-cards">
            {features.map((feature) => (
              <article
                className={`agentic-overview-card ${feature.type}`}
                key={feature.title}
              >
                <div className={`agentic-overview-sphere ${feature.type}`}>
                  <span />
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
