
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import "./CertificationSection.css";

const certificationItems = [
  {
    title: "Programme Completion Certificate",
    description:
      "Receive a certificate upon successful completion, demonstrating your practical knowledge of agentic AI.",
  },
  {
    title: "Project Portfolio",
    description:
      "Showcase your RAG agent, analytics dashboard and deployed multi-agent system, complete with evaluation reports and LangSmith traces.",
  },
  {
    title: "Career Readiness Certificate",
    description:
      "Demonstrate your ability to design, build, evaluate and deploy real-world AI agent systems through practical projects.",
  },
];

const platformLogos = [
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
  const [activeItem, setActiveItem] = useState<number>(0);

  const toggleItem = (index: number) => {
    setActiveItem((current) => (current === index ? -1 : index));
  };

  return (
    <section className="agentic-certification">
      <div className="agentic-certification-container">

        {/* LEFT COLUMN */}

        <div className="agentic-certification-left">

          <div className="agentic-certification-intro">
            <span className="agentic-certification-label">
              CERTIFICATIONS
            </span>

            <h2>
              Earn a Recognised Agentic AI
              <br />
              Certification
            </h2>

            <p>
              Successfully completing our Online Agentic AI Course earns
              you a certification that validates your practical skills,
              along with a portfolio of deployed, measurable agent projects
              to show employers.
            </p>
          </div>

          <div className="agentic-certification-details">

            <div className="agentic-certification-ai-image">
              <img
                src="/images/agentic-certification-ai.webp"
                alt="Futuristic artificial intelligence robot"
              />
            </div>

            <div className="agentic-certification-accordion">
              {certificationItems.map((item, index) => {
                const isOpen = activeItem === index;

                return (
                  <div
                    className={`agentic-certification-accordion-item ${
                      isOpen ? "active" : ""
                    }`}
                    key={item.title}
                  >
                    <button
                      className="agentic-certification-accordion-header"
                      onClick={() => toggleItem(index)}
                      aria-expanded={isOpen}
                    >
                      <span>{item.title}</span>

                      <ChevronDown
                        className="agentic-certification-chevron"
                        size={20}
                      />
                    </button>

                    <div
                      className={`agentic-certification-accordion-panel ${
                        isOpen ? "open" : ""
                      }`}
                    >
                      <div className="agentic-certification-accordion-inner">
                        <p>{item.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

        {/* RIGHT COLUMN */}

        <div className="agentic-certification-right">

          <div className="agentic-certification-preview">
            <img
              src="/images/agentic-certificate.webp"
              alt="NextLeap Agentic AI certificate of completion"
            />
          </div>

          <h3>
            Graduate with a certification and a portfolio of deployed
            agent projects that show you can build real AI systems.
          </h3>

          <div className="agentic-certification-platforms">
            {platformLogos.map((platform) => (
              <div
                className="agentic-certification-platform"
                key={platform.name}
                title={platform.name}
              >
                <img src={platform.image} alt={platform.name} />
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
