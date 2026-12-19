
import { useState } from "react";
import "./CertificationsSection.css";

const certificationItems = [
  {
    title: "Programme Completion Certificate",
    description:
      "Receive a recognised Cyber Security Certification upon successfully completing the programme, validating your practical knowledge of cyber defence, ethical hacking, and security operations.",
  },
  {
    title: "Practical Project Portfolio",
    description:
      "Build a professional portfolio featuring vulnerability assessments, network security projects, threat detection exercises, and incident response case studies to showcase your practical cyber security skills.",
  },
  {
    title: "Career Readiness Certificate",
    description:
      "Demonstrate your readiness for cyber security roles with practical experience, industry-relevant skills, and a portfolio of projects that highlight your ability to solve real-world security challenges.",
  },
];

export default function CertificationsSection() {
  const [activeItem, setActiveItem] = useState<number | null>(0);

  return (
    <section className="cyber-certifications">
      <div className="cyber-certifications-container">

        {/* TOP CONTENT */}
        <div className="cyber-certifications-top">
          <div className="cyber-certifications-intro">
            <span className="cyber-certifications-label">
              CERTIFICATIONS
            </span>

            <h2>
              Earn a Recognised Cyber Security
              <br />
              Certification
            </h2>

            <p>
              Successfully completing our Online Cyber Security Course earns
              you an industry-recognised certification that validates your
              practical cyber security skills. Combined with hands-on projects
              and real-world security labs, you'll graduate with credentials
              that demonstrate your readiness for today's cyber security roles.
            </p>
          </div>

          <div className="cyber-certificate-image">
            <img
              src="/images/cyber-certificate.webp"
              alt="NextLeap Cyber Security Certificate"
            />
          </div>
        </div>

        {/* BOTTOM CONTENT */}
        <div className="cyber-certifications-bottom">

          {/* LEFT IMAGE */}
          <div className="cyber-certifications-visual">
            <img
              src="/images/cyber-certifications-visual.webp"
              alt="Cyber security technology illustration"
            />
          </div>

          {/* ACCORDION */}
          <div className="cyber-certifications-accordion">
            {certificationItems.map((item, index) => {
              const isOpen = activeItem === index;

              return (
                <div
                  className={`cyber-certification-item ${
                    isOpen ? "active" : ""
                  }`}
                  key={item.title}
                >
                  <button
                    className="cyber-certification-trigger"
                    onClick={() =>
                      setActiveItem(isOpen ? null : index)
                    }
                    aria-expanded={isOpen}
                  >
                    <span>{item.title}</span>

                    <span className="cyber-certification-chevron">
                      {isOpen ? "⌃" : "⌄"}
                    </span>
                  </button>

                  <div
                    className={`cyber-certification-content ${
                      isOpen ? "open" : ""
                    }`}
                  >
                    <div>
                      <p>{item.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT CONTENT */}
          <div className="cyber-certifications-right">
            <h3>
              Graduate with recognised cyber security certifications and a
              practical portfolio that demonstrates your job-ready security
              skills to employers.
            </h3>

            <div className="cyber-certifications-platforms">
              <div className="cyber-platform-icon">
                <img src="/images/microsoft-teams.webp" alt="Microsoft Teams" />
              </div>

              <div className="cyber-platform-icon">
                <img src="/images/messanger.webp" alt="Messenger" />
              </div>

              <div className="cyber-platform-icon">
                <img src="/images/slack.webp" alt="Slack" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
