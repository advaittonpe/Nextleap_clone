
import {
  Gem,
  ShieldCheck,
  Crown,
  ArrowRight,
  GraduationCap,
} from "lucide-react";

import "./ProgrammeFeesSection.css";
import { getContactPath } from "../../../utils/contactPath";

const paymentOptions = [
  {
    title: "One-Time Payment",
    description:
      "Pay the full programme fee upfront and begin your learning journey immediately.",
    icon: Gem,
    theme: "blue",
  },
  {
    title: "Monthly Instalments",
    description:
      "Spread the cost with manageable monthly payment plans.",
    icon: ShieldCheck,
    theme: "purple",
  },
  {
    title: "Flexible Finance Options",
    description:
      "Additional finance options may be available, subject to eligibility and programme availability.",
    icon: Crown,
    theme: "purple",
  },
];

const courseBenefits = [
  "28 Live Weekend Sessions",
  "Flexible Payment Plans",
  "Expert Mentor Support",
  "Career Guidance Included",
  "Agentic AI Certification",
];

export default function ProgrammeFeesSection() {
  const contactPath = getContactPath();
  return (
    <section className="agentic-fees" id="programme-fees">
      <div className="agentic-fees-container">

        {/* LEFT CONTENT */}
        <div className="agentic-fees-left">
          <span className="agentic-fees-label">PROGRAMME FEES</span>

          <h2>
            Flexible Payment
            <br />
            Options
          </h2>

          <p className="agentic-fees-description">
            Invest in your future with flexible payment plans.
            Speak with our admissions team to find the option
            that suits you.
          </p>

          <div className="agentic-fees-timeline">
            {paymentOptions.map((option) => {
              const Icon = option.icon;

              return (
                <div className="agentic-fees-item" key={option.title}>
                  <div className={`agentic-fees-icon ${option.theme}`}>
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <div className="agentic-fees-item-content">
                    <h3>{option.title}</h3>
                    <p>{option.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT CONTACT CARD */}
        <div className="agentic-fees-contact">
          <div className="agentic-fees-decoration" />

          <div className="agentic-fees-contact-content">
            <div className="agentic-fees-course-heading">
              <h3>Online Agentic AI Course</h3>
              <a href={contactPath} className="agentic-fees-enrol-tag">
                <GraduationCap size={14} />
                Enrol Now
              </a>
            </div>

            <div className="agentic-fees-contact-divider" />

            <h2>Contact Us</h2>

            <p className="agentic-fees-contact-description">
              Request the latest fees &amp; finance options
            </p>

            <a href={contactPath} className="agentic-fees-button">
              View Fees &amp; Finance
              <br />
              Options <ArrowRight size={17} />
            </a>
          </div>

          <ul className="agentic-fees-benefits">
            {courseBenefits.map((benefit) => (
              <li key={benefit}>
                <span>◆</span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}
