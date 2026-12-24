
import {
  Gem,
  BadgePercent,
  Crown,
  ArrowRight,
  GraduationCap,
} from "lucide-react";

import "./ProgrammeFees.css";
import { getContactPath } from "../../../utils/contactPath";

const paymentOptions = [
  {
    icon: Gem,
    title: "One-Time Payment",
    description:
      "Pay your programme fee upfront and begin learning immediately with full access to the curriculum.",
  },
  {
    icon: BadgePercent,
    title: "Monthly Instalments",
    description:
      "Spread your investment with flexible monthly instalment plans suitable for professionals and aspiring data scientists.",
  },
  {
    icon: Crown,
    title: "Flexible Finance Options",
    description:
      "Additional finance and payment options may be available depending on eligibility and programme availability.",
  },
];

const benefits = [
  "Flexible Payment Plans",
  "Monthly Instalments Available",
  "Live Expert Mentorship",
  "Career Coaching & Placement Support",
  "Industry-Recognised Data Science Certification",
];

export default function ProgrammeFees() {
  const contactPath = getContactPath();
  return (
    <section className="ds-fees-section">
      <div className="ds-fees-container">

        {/* LEFT CONTENT */}
        <div className="ds-fees-left">

          <span className="ds-fees-label">
            PROGRAMME FEES
          </span>

          <h2>
            Flexible Ways to Invest in
            <br />
            Your Future
          </h2>

          <p className="ds-fees-description">
            Choose a payment option that fits your budget and start
            building practical Data Science, Machine Learning, and AI
            skills without unnecessary financial barriers.
          </p>

          <div className="ds-fees-options">
            {paymentOptions.map((option) => {
              const Icon = option.icon;

              return (
                <div className="ds-fees-option" key={option.title}>
                  <div className="ds-fees-icon">
                    <Icon size={23} />
                  </div>

                  <div className="ds-fees-option-content">
                    <h3>{option.title}</h3>
                    <p>{option.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT CARD */}
        <div className="ds-fees-card">

          <div className="ds-fees-card-decoration" />

          <div className="ds-fees-card-left">
            <div className="ds-fees-course-heading">
              <h3>
                Online
                <br />
                Data
                <br />
                Science
                <br />
                Course
              </h3>

              <a href={contactPath} className="ds-fees-enrol-tag">
                <GraduationCap size={13} />
                Enrol Today
              </a>
            </div>

            <div className="ds-fees-divider" />

            <h2>Contact Us</h2>

            <p>
              Request the latest programme
              <br />
              fees & payment options
            </p>

            <a href={contactPath} className="ds-fees-button">
              View Fees & Payment
              <br />
              Options <ArrowRight size={17} />
            </a>
          </div>

          <div className="ds-fees-card-right">
            <ul>
              {benefits.map((benefit) => (
                <li key={benefit}>
                  <span className="ds-fees-bullet">◆</span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
