
import {
  Gem,
  ShieldCheck,
  Crown,
  GraduationCap,
  ArrowRight,
} from "lucide-react";

import "./ProgrammeFees.css";
import { getContactPath } from "../../../utils/contactPath";

const paymentOptions = [
  {
    title: "One-Time Payment",
    description:
      "Pay the full programme fee upfront and begin your learning journey immediately.",
    icon: Gem,
    type: "blue",
  },
  {
    title: "Monthly Instalments",
    description:
      "Spread the cost with manageable monthly payment plans.",
    icon: ShieldCheck,
    type: "purple",
  },
  {
    title: "Flexible Finance Options",
    description:
      "Additional finance options may be available, subject to eligibility and programme availability.",
    icon: Crown,
    type: "purple",
  },
];

const courseBenefits = [
  "84 Contact Hours",
  "Flexible Payment Plans",
  "Expert Mentor Support",
  "Career Guidance Included",
  "Supply Chain Certification",
];

export default function ProgrammeFees() {
  const contactPath = getContactPath();
  return (
    <section className="sc-fees-section">
      <div className="sc-fees-container">

        {/* LEFT SIDE */}
        <div className="sc-fees-left">

          <span className="sc-fees-label">
            PROGRAMME FEES
          </span>

          <h2>
            Flexible Payment
            <br />
            Options
          </h2>

          <p className="sc-fees-description">
            Invest in your future with flexible payment plans.
            The next cohort starts on 5 December 2026. Speak with
            our admissions team to find the option that suits you.
          </p>

          <div className="sc-payment-timeline">
            {paymentOptions.map((option) => {
              const Icon = option.icon;

              return (
                <div className="sc-payment-item" key={option.title}>
                  <div className="sc-payment-icon-column">
                    <div className={`sc-payment-icon ${option.type}`}>
                      <Icon size={27} strokeWidth={1.8} />
                    </div>
                  </div>

                  <div className="sc-payment-content">
                    <h3>{option.title}</h3>
                    <p>{option.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="sc-fees-contact-card">

          <div className="sc-fees-card-decoration" />

          <div className="sc-fees-contact-content">

            <div className="sc-fees-card-top">
              <h3>
                Online
                <br />
                Supply
                <br />
                Chain &
                <br />
                Logistics
                <br />
                Course
              </h3>

              <a href={contactPath} className="sc-fees-enrol-tag">
                <GraduationCap size={14} />
                Enrol Now
              </a>
            </div>

            <div className="sc-fees-divider" />

            <h2>Contact Us</h2>

            <p>
              Request the latest fees & finance options
            </p>

            <a href={contactPath} className="sc-fees-button">
              View Fees & Finance
              <br />
              Options <ArrowRight size={17} />
            </a>
          </div>

          <ul className="sc-fees-benefits">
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
