
import { useState } from "react";
import "./CertificationSection.css";

const certificationItems = [
  {
    title: "Programme Completion Certificate",
    description:
      "Receive a certificate upon successful completion, demonstrating your practical knowledge of supply chain and logistics.",
  },
  {
    title: "Capstone Portfolio",
    description:
      "Showcase your capstone diagnosis, recommendations and business case to potential employers.",
  },
  {
    title: "Career Readiness Certificate",
    description:
      "Where applicable, receive an additional certificate recognising your career preparation and employability skills.",
  },
];

export default function CertificationSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="sc-certification">
      <div className="sc-certification-container">

        {/* LEFT SIDE */}
        <div className="sc-certification-left">
          <div className="sc-certification-heading">
            <span className="sc-certification-label">
              CERTIFICATIONS
            </span>

            <h2>
              Earn a Recognised Supply Chain &amp;
              <br />
              Logistics Certification
            </h2>

            <p>
              Successfully completing our Online Supply Chain &amp;
              Logistics Course earns you a certification that validates
              your practical skills, along with your capstone project
              to show employers.
            </p>
          </div>

          <div className="sc-certification-content">
            <div className="sc-certification-robot">
              <img
                src="/images/supply-chain-certification-robot.webp"
                alt="AI technology illustration"
              />
            </div>

            <div className="sc-certification-accordion">
              {certificationItems.map((item, index) => {
                const isActive = activeIndex === index;

                return (
                  <div
                    className={`sc-certification-item ${
                      isActive ? "active" : ""
                    }`}
                    key={item.title}
                  >
                    <button
                      className="sc-certification-trigger"
                      onClick={() =>
                        setActiveIndex(isActive ? null : index)
                      }
                      aria-expanded={isActive}
                    >
                      <span>{item.title}</span>
                      <span className="sc-certification-arrow">
                        {isActive ? "⌃" : "⌄"}
                      </span>
                    </button>

                    {isActive && (
                      <div className="sc-certification-description">
                        {item.description}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="sc-certification-right">
          <div className="sc-certification-certificate">
            <img
              src="/images/supply-chain-certificate.webp"
              alt="Supply Chain and Logistics certificate"
            />
          </div>

          <h3>
            Graduate with a certification and a capstone project that
            shows you can diagnose a supply chain and make the business
            case to fix it.
          </h3>

          <div className="sc-certification-platforms">
            <div className="sc-certification-platform">
              <img src="/images/microsoft-teams.webp" alt="Microsoft Teams" />
            </div>

            <div className="sc-certification-platform">
              <img src="/images/messanger.webp" alt="Messenger" />
            </div>

            <div className="sc-certification-platform">
              <img src="/images/slack.webp" alt="Slack" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
