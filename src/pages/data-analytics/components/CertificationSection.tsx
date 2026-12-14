
import { useState } from "react";
import "./CertificationSection.css";

const certificationItems = [
  {
    title: "Programme Completion Certificate",
    description:
      "Receive a recognised certificate upon successful completion of the programme, demonstrating your practical knowledge of data analytics.",
  },
  {
    title: "Project Portfolio",
    description:
      "Build a professional portfolio of industry-focused projects that demonstrates your ability to analyse data, create visualisations and communicate business insights.",
  },
  {
    title: "Career Readiness Certificate",
    description:
      "Showcase your career-ready skills and demonstrate your preparation for professional opportunities in data analytics.",
  },
];

export default function CertificationSection() {
  const [activeItem, setActiveItem] = useState<number | null>(0);

  return (
    <section className="certification-section">
      {/* Top section */}
      <div className="certification-top">
        <div className="certification-intro">
          <span className="certification-label">
            CERTIFICATIONS
          </span>

          <h2>
            Earn a Recognised Data Analytics Certification
          </h2>

          <p>
            Successfully completing our Online Data Analytics Course
            earns you a recognised certification that validates your
            practical skills and strengthens your professional profile.
            Along with industry-focused projects, you'll graduate with
            credentials that showcase your job-ready capabilities to
            employers.
          </p>
        </div>

        <div className="certification-preview">
          <img
            src="/images/data-analytics-certificate.webp"
            alt="Data Analytics Certificate"
          />
        </div>
      </div>

      {/* Bottom section */}
      <div className="certification-content">

        {/* AI image */}
        <div className="certification-ai-image">
          <img
            src="/images/data-analytics-ai.webp"
            alt="Artificial intelligence technology"
          />
        </div>

        {/* Accordion */}
        <div className="certification-accordion">
          {certificationItems.map((item, index) => (
            <div
              className={`certification-accordion-item ${
                activeItem === index ? "open" : ""
              }`}
              key={item.title}
            >
              <button
                className="certification-accordion-trigger"
                onClick={() =>
                  setActiveItem(
                    activeItem === index ? null : index
                  )
                }
                aria-expanded={activeItem === index}
              >
                <span>{item.title}</span>

                <span className="certification-chevron">
                  {activeItem === index ? "⌃" : "⌄"}
                </span>
              </button>

              {activeItem === index && (
                <div className="certification-accordion-description">
                  {item.description}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right information */}
        <div className="certification-benefits">
          <h3>
            Graduate with recognised certifications and a
            professional project portfolio that showcases
            your job-ready data analytics skills.
          </h3>

          <div className="certification-tools">
            <div className="certification-tool teams">
              <span className="teams-logo">T</span>
              <span className="teams-shapes">●</span>
            </div>

            <div className="certification-tool messenger">
              <span className="messenger-logo">➤</span>
            </div>

            <div className="certification-tool slack">
              <span className="slack-logo">✣</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
