
import { Gem, ShieldCheck, BriefcaseBusiness, Shield, ArrowRight } from "lucide-react";
import "./ProgrammeFees.css";
import { getContactPath } from "../../../utils/contactPath";

const paymentOptions = [
  {
    icon: Gem,
    title: "One-Time Payment",
    description:
      "Pay the full programme fee upfront and receive immediate access to your cyber security learning journey.",
  },
  {
    icon: ShieldCheck,
    title: "Monthly Instalments",
    description:
      "Spread the cost with affordable monthly instalment plans designed for students and working professionals.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Flexible Payment Plans",
    description:
      "Speak with our admissions team to explore a payment option that works best for your budget.",
  },
];

const benefits = [
  "Flexible Payment Plans",
  "Monthly Instalments Available",
  "Hands-on Cyber Labs",
  "Expert Mentor Support",
  "Industry-Recognised Cyber Security Certification",
];

export default function ProgrammeFees() {
  const contactPath = getContactPath();
  return (
    <section className="cyber-fees-section">
      <div className="cyber-fees-container">

        {/* LEFT CONTENT */}
        <div className="cyber-fees-left">
          <span className="cyber-fees-label">PROGRAMME FEES</span>

          <h2>Flexible Payment<br />Options</h2>

          <p className="cyber-fees-intro">
            Start building your cyber security career with flexible
            payment plans designed to suit your budget. Speak with
            our admissions team to explore the payment option that
            works best for you.
          </p>

          <div className="cyber-fees-timeline">
            {paymentOptions.map((option) => {
              const Icon = option.icon;

              return (
                <div className="cyber-fees-item" key={option.title}>
                  <div className="cyber-fees-timeline-icon">
                    <Icon size={25} strokeWidth={1.8} />
                  </div>

                  <div className="cyber-fees-item-content">
                    <h3>{option.title}</h3>
                    <p>{option.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT CONTACT CARD */}
        <div className="cyber-fees-card">
          <div className="cyber-fees-card-main">
            <div className="cyber-fees-card-heading">
              <h3>
                Online
                <br />
                Cyber
                <br />
                Security
                <br />
                Course
              </h3>

              <a href={contactPath} className="cyber-fees-enrol-tag">
                <Shield size={13} />
                Enrol Today
              </a>
            </div>

            <div className="cyber-fees-card-divider" />

            <h2>Contact Us</h2>

            <p>
              Request the latest fees &amp;
              <br />
              payment options
            </p>

            <a href={contactPath} className="cyber-fees-button">
              View Fees &amp; Payment
              <br />
              Options <ArrowRight size={17} />
            </a>
          </div>

          <div className="cyber-fees-benefits">
            <ul>
              {benefits.map((benefit) => (
                <li key={benefit}>
                  <span className="cyber-fees-bullet" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
}
