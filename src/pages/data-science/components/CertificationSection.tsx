
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import "./CertificationSection.css";

const certificationItems = [
  {
    title: "Programme Completion Certificate",
    description:
      "Receive a recognised certificate upon successful completion of the programme, demonstrating your practical knowledge of data science, Python, and machine learning.",
  },
  {
    title: "Project Portfolio",
    description:
      "Showcase your practical experience through industry-focused data science projects, machine learning models, and real-world problem-solving assignments.",
  },
  {
    title: "Career Readiness Certificate",
    description:
      "Validate your professional skills and career readiness with a certificate highlighting your technical expertise and practical experience.",
  },
];

export default function CertificationSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="ds-certification-section">
      <div className="ds-certification-container">

        {/* LEFT CONTENT */}
        <div className="ds-certification-left">
          <div className="ds-certification-heading">
            <span className="ds-certification-label">
              CERTIFICATIONS
            </span>

            <h2>
              Earn a Recognised Data Science
              Certification
            </h2>

            <p>
              Successfully completing our Online Data Science Course earns
              you a recognised certification that validates your practical
              skills and strengthens your professional profile. Along with
              industry-focused projects, you'll graduate with credentials
              that showcase your job-ready capabilities to employers.
            </p>
          </div>

          <div className="ds-certification-left-content">

            <div className="ds-certification-ai-image">
              <img
                src="/images/ds-ai-certificate.webp"
                alt="Artificial intelligence illustration"
              />
            </div>

            <div className="ds-certification-accordion">
              {certificationItems.map((item, index) => (
                <div
                  className={`ds-certification-accordion-item ${
                    activeIndex === index ? "active" : ""
                  }`}
                  key={item.title}
                >
                  <button
                    className="ds-certification-accordion-header"
                    onClick={() => toggleItem(index)}
                    aria-expanded={activeIndex === index}
                  >
                    <span>{item.title}</span>

                    {activeIndex === index ? (
                      <ChevronUp size={19} />
                    ) : (
                      <ChevronDown size={19} />
                    )}
                  </button>

                  {activeIndex === index && (
                    <div className="ds-certification-accordion-content">
                      <p>{item.description}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="ds-certification-right">

          <div className="ds-certification-preview">
            <img
              src="/images/ds-certificate-sample.webp"
              alt="Data Science course completion certificate"
            />
          </div>

          <h3>
            Graduate with recognised certifications and a professional
            project portfolio that showcases your job-ready data science
            skills.
          </h3>

          <div className="ds-certification-platforms">
            <div className="ds-certification-platform">
              <img src="/images/microsoft-teams.webp" alt="Microsoft Teams" />
            </div>

            <div className="ds-certification-platform">
              <img src="/images/messenger.webp" alt="Messenger" />
            </div>

            <div className="ds-certification-platform">
              <img src="/images/slack.webp" alt="Slack" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
