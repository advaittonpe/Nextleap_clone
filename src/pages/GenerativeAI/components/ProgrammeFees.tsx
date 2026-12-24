
import {
  Gem,
  BadgePercent,
  CreditCard,
  Check,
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
      "Pay the full programme fee upfront and get immediate access to live classes, AI projects, and learning resources.",
  },
  {
    icon: BadgePercent,
    title: "Monthly Instalments",
    description:
      "Spread the cost with convenient monthly payment plans designed for students and working professionals.",
  },
  {
    icon: CreditCard,
    title: "Flexible Finance Options",
    description:
      "Choose a payment option that works best for your budget and start building practical AI skills.",
  },
];

const benefits = [
  "Flexible Payment Plans",
  "Monthly Instalments Available",
  "Live Expert Mentorship",
  "Hands-on AI Projects",
  "Industry-Recognised AI Certification",
];

export default function ProgrammeFees() {
  const contactPath = getContactPath();
  return (
    <section className="ga-fees-section" id="programme-fees">
      <div className="ga-fees-container">
        <div className="ga-fees-left">
          <span className="ga-fees-eyebrow">PROGRAMME FEES</span>

          <h2>
            Flexible Payment
            <br />
            Options
          </h2>

          <p className="ga-fees-intro">
            Start your Generative AI journey with payment options designed
            to fit your budget. Choose the plan that works best for you and
            begin building practical AI skills without unnecessary financial
            barriers.
          </p>

          <div className="ga-fees-options">
            {paymentOptions.map((option, index) => {
              const Icon = option.icon;

              return (
                <div className="ga-fees-option" key={option.title}>
                  <div className="ga-fees-timeline">
                    <div className={`ga-fees-icon ga-fees-icon-${index + 1}`}>
                      <Icon size={23} strokeWidth={1.8} />
                    </div>

                    {index !== paymentOptions.length - 1 && (
                      <div className="ga-fees-connector" />
                    )}
                  </div>

                  <div className="ga-fees-option-content">
                    <h3>{option.title}</h3>
                    <p>{option.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="ga-fees-contact-card">
          <div className="ga-fees-decoration" />

          <div className="ga-fees-card-content">
            <div className="ga-fees-card-left">
              <div className="ga-fees-course-title">
                <h3>
                  Online
                  <br />
                  Generative
                  <br />
                  AI Course
                </h3>

                <a href={contactPath} className="ga-fees-enrol-tag">
                  <GraduationCap size={13} />
                  Enrol Today
                </a>
              </div>

              <div className="ga-fees-card-divider" />

              <h2>Contact Us</h2>

              <p>Request the latest fees &amp; payment options</p>

              <a href={contactPath} className="ga-fees-button">
                View Fees &amp; Payment
                <br />
                Options <ArrowRight size={17} />
              </a>
            </div>

            <ul className="ga-fees-benefits">
              {benefits.map((benefit) => (
                <li key={benefit}>
                  <Check size={15} />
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
