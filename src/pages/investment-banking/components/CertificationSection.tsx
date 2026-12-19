
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import "./CertificationSection.css";

const certificationItems = [
  {
    title: "Programme Completion Certificate",
    description:
      "Receive a certificate upon successful completion, demonstrating your practical knowledge of investment banking.",
  },
  {
    title: "Deal Portfolio",
    description:
      "Showcase your valuation models, 3-statement and LBO models, case study and capstone pitch.",
  },
  {
    title: "Career Readiness Certificate",
    description:
      "Where applicable, receive an additional certificate recognising your career preparation and employability skills.",
  },
];

export default function CertificationSection() {
  const [activeItem, setActiveItem] = useState<number | null>(0);

  return (
    <section className="ib-certification-section">
      <div className="ib-certification-container">

        {/* LEFT COLUMN */}
        <div className="ib-certification-left">
          <span className="ib-certification-label">
            CERTIFICATIONS
          </span>

          <h2>
            Earn a Recognised Investment
            <br />
            Banking Certification
          </h2>

          <p className="ib-certification-description">
            Successfully completing our Online Investment Banking Course
            earns you a certification that validates your practical skills,
            along with a portfolio of models and deal work to show employers.
          </p>

          <div className="ib-certification-left-content">
            <div className="ib-certification-ai-image">
              <img
                src="/images/ai-certification-visual.webp"
                alt="AI robotic face"
              />
            </div>

            <div className="ib-certification-accordion">
              {certificationItems.map((item, index) => {
                const isOpen = activeItem === index;

                return (
                  <div
                    className={`ib-certification-accordion-item ${
                      isOpen ? "active" : ""
                    }`}
                    key={item.title}
                  >
                    <button
                      className="ib-certification-accordion-header"
                      onClick={() =>
                        setActiveItem(isOpen ? null : index)
                      }
                      aria-expanded={isOpen}
                    >
                      <span>{item.title}</span>
                      <ChevronDown
                        size={19}
                        className={isOpen ? "rotated" : ""}
                      />
                    </button>

                    {isOpen && (
                      <div className="ib-certification-accordion-body">
                        <p>{item.description}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="ib-certification-right">
          <div className="ib-certification-certificate">
            <img
              src="/images/certificate.webp"
              alt="Investment Banking Certificate"
            />
          </div>

          <h3>
            Graduate with a certification and a portfolio of models and
            deal work that shows you can think and build like a banker.
          </h3>

          <div className="ib-certification-platforms">
            <div className="ib-certification-platform">
              <img src="/images/microsoft-teams.webp" alt="Microsoft Teams" />
            </div>

            <div className="ib-certification-platform">
              <img src="/images/messanger.webp" alt="Messenger" />
            </div>

            <div className="ib-certification-platform">
              <img src="/images/slack.webp" alt="Slack" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
