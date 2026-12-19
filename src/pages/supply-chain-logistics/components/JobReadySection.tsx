
import "./JobReadySection.css";

const highlights = [
  "3.5 Months, 84 Contact Hours",
  "Saturday & Sunday Schedule",
  "Basic to Intermediate Level",
  "14 Modules, 28 Sessions",
  "Expert Mentorship",
  "Career Support",
];

export default function JobReadySection() {
  return (
    <section className="scl-job-ready">
      <div className="scl-job-ready-container">

        {/* LEFT CONTENT */}

        <div className="scl-job-ready-left">
          <h3>
            Understand the whole chain, from sourcing to last-mile
            delivery, and learn to measure and improve it.
          </h3>

          <p>
            Our Online Supply Chain &amp; Logistics Course builds a solid
            foundation from first principles. Each session combines clear
            concepts, real-world examples and step-by-step calculations,
            and ends with an analytics focus covering the KPIs and methods
            used in that area.
          </p>

          <div className="scl-job-ready-highlights">
            {highlights.map((item, index) => (
              <div className="scl-job-ready-highlight" key={index}>
                <span className="scl-job-ready-bullet">◆</span>
                <span>{item}</span>
              </div>
            ))}
          </div>

          <a href="#curriculum" className="scl-job-ready-button">
            Download Curriculum <span>→</span>
          </a>
        </div>

        {/* RIGHT CONTENT */}

        <div className="scl-job-ready-right">
          <h2>Become a Supply Chain Professional</h2>

          <div className="scl-job-ready-cards">

            {/* CARD ONE */}

            <article className="scl-job-ready-card scl-card-blue">
              <div className="scl-card-orb scl-orb-teal">
                <span />
              </div>

              <h3>Analytics Built In</h3>

              <p>
                Work with KPIs such as OTIF, fill rate, MAPE,
                inventory turnover, landed cost and cost-to-serve,
                not just theory.
              </p>
            </article>

            {/* CARD TWO */}

            <article className="scl-job-ready-card scl-card-peach">
              <div className="scl-card-orb scl-orb-orange">
                <span />
              </div>

              <h3>End-to-End View</h3>

              <p>
                Cover procurement, planning, inventory, warehousing,
                transport, trade, technology, sustainability and
                finance in one course.
              </p>
            </article>

          </div>
        </div>

      </div>
    </section>
  );
}
