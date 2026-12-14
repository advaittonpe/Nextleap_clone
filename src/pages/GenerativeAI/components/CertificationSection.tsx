
import { useState } from "react";
import "./CertificationSection.css";

const certificationItems = [
  {
    title: "Programme Completion Certificate",
    description:
      "Receive an industry-recognised Generative AI Certification upon successful completion of the programme, validating your practical knowledge of AI, prompt engineering, and business applications.",
  },
  {
    title: "AI Project Portfolio",
    description:
      "Showcase your practical skills through real-world Generative AI projects, including AI-powered applications, workflow automation, and your final capstone project.",
  },
  {
    title: "Career Readiness Certificate",
    description:
      "Demonstrate your professional readiness with experience in industry-relevant AI tools, practical problem-solving, and real-world business applications.",
  },
];

const communicationTools = [
  {
    name: "Microsoft Teams",
    image: "/images/microsoft-teams.webp",
  },
  {
    name: "Messenger",
    image: "/images/messanger.webp",
  },
  {
    name: "Slack",
    image: "/images/slack.webp",
  },
];

export default function CertificationSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="ga-certification-section">
      <div className="ga-certification-container">
        <div className="ga-certification-grid">
          {/* LEFT COLUMN */}
          <div className="ga-certification-left">
            <div className="ga-certification-heading">
              <span className="ga-certification-label">
                CERTIFICATIONS
              </span>

              <h2>
                Earn an Industry-Recognised AI Certification
              </h2>

              <p>
                Successfully complete our Online Generative AI Course and
                earn a recognised certification that validates your practical
                AI skills. Alongside real-world AI projects and hands-on
                experience with leading AI tools, you'll graduate with
                credentials that demonstrate your readiness for today's
                AI-driven workplace.
              </p>
            </div>

            <div className="ga-certification-details">
              <div className="ga-certification-visual">
                <img
                  src="/images/ai-certification-visual.webp"
                  alt="Artificial intelligence digital illustration"
                />
              </div>

              <div className="ga-certification-accordion">
                {certificationItems.map((item, index) => {
                  const isActive = activeIndex === index;

                  return (
                    <div
                      className={`ga-certification-item ${
                        isActive ? "active" : ""
                      }`}
                      key={item.title}
                    >
                      <button
                        className="ga-certification-trigger"
                        onClick={() =>
                          setActiveIndex(isActive ? null : index)
                        }
                        aria-expanded={isActive}
                      >
                        <span>{item.title}</span>

                        <span className="ga-certification-chevron">
                          {isActive ? "⌃" : "⌄"}
                        </span>
                      </button>

                      {isActive && (
                        <div className="ga-certification-content">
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
          <div className="ga-certification-right">
            <div className="ga-certificate-image">
              <img
                src="/images/generative-ai-certificate.webp"
                alt="Generative AI course completion certificate"
              />
            </div>

            <h3>
              Graduate with an industry-recognised AI certification and a
              professional portfolio showcasing practical Generative AI
              projects built using today's leading AI tools.
            </h3>

            <div className="ga-certification-tools">
              {communicationTools.map((tool) => (
                <div
                  className="ga-certification-tool"
                  key={tool.name}
                  title={tool.name}
                >
                  <img src={tool.image} alt={tool.name} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
