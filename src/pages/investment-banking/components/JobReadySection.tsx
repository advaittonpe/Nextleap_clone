
import "./JobReadySection.css";

const highlights = [
  "3.5 Months, 28 Sessions",
  "Saturday & Sunday Schedule",
  "Basic to Intermediate Level",
  "Live Modelling & Case Studies",
  "Expert Mentorship",
  "Career Support",
];

const features = [
  {
    title: "Models Built From Scratch",
    description:
      "Build DCF, trading comps, precedent transaction, 3-statement and LBO models in Excel, using live market data.",
    type: "models",
  },
  {
    title: "Real Deal Workflow",
    description:
      "Follow a deal from mandate to pitch, and finish with a live M&A or IPO deal simulation.",
    type: "workflow",
  },
];

export default function JobReadySection() {
  return (
    <section className="ib-overview">
      <div className="ib-overview-container">
        <div className="ib-overview-left">
          <h3>
            Understand the deals, read the numbers and build the models,
            the way investment bankers do.
          </h3>

          <p className="ib-overview-description">
            Our Online Investment Banking Course takes you from the basics
            of how investment banks operate to building valuation,
            3-statement and LBO models. Every session combines a lecture,
            live modelling and a case discussion, and produces a
            deliverable that becomes part of your personal deal portfolio.
          </p>

          <div className="ib-overview-highlights">
            {highlights.map((item) => (
              <div className="ib-overview-highlight" key={item}>
                <span className="ib-overview-bullet" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <a href="#curriculum" className="ib-overview-button">
            Download Curriculum <span>→</span>
          </a>
        </div>

        <div className="ib-overview-right">
          <h2>Think and Work Like a Banker</h2>

          <div className="ib-overview-cards">
            {features.map((feature) => (
              <article
                className={`ib-overview-card ${feature.type}`}
                key={feature.title}
              >
                <div className={`ib-overview-orb ${feature.type}`}>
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
