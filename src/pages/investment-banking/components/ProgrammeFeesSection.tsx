
import { Gem, BadgeCheck, Crown, ArrowRight } from "lucide-react";
import "./ProgrammeFeesSection.css";
import { getContactPath } from "../../../utils/contactPath";

const paymentOptions = [
  {
    title: "One-Time Payment",
    description:
      "Pay the full programme fee upfront and begin your learning journey immediately.",
    icon: Gem,
    color: "blue",
  },
  {
    title: "Monthly Instalments",
    description:
      "Spread the cost with manageable monthly payment plans.",
    icon: BadgeCheck,
    color: "purple",
  },
  {
    title: "Flexible Finance Options",
    description:
      "Additional finance options may be available, subject to eligibility and programme availability.",
    icon: Crown,
    color: "purple",
  },
];

const courseBenefits = [
  "28 Weekend Sessions",
  "Flexible Payment Plans",
  "Expert Mentor Support",
  "Career Guidance Included",
  "Investment Banking Certification",
];

export default function ProgrammeFeesSection() {
  const contactPath = getContactPath();
  return (
    <section className="ib-fees-section">
      <div className="ib-fees-container">

        {/* LEFT CONTENT */}
        <div className="ib-fees-left">
          <span className="ib-fees-label">PROGRAMME FEES</span>

          <h2>
            Flexible Payment
            <br />
            Options
          </h2>

          <p className="ib-fees-description">
            Invest in your future with flexible payment plans. The next
            cohort starts on 5 December 2026. Speak with our admissions
            team to find the option that suits you.
          </p>

          <div className="ib-fees-timeline">
            {paymentOptions.map((option) => {
              const Icon = option.icon;

              return (
                <div className="ib-fees-timeline-item" key={option.title}>
                  <div className={`ib-fees-timeline-icon ${option.color}`}>
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <div className="ib-fees-timeline-content">
                    <h3>{option.title}</h3>
                    <p>{option.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT CONTACT CARD */}
        <div className="ib-fees-contact-card">
          <div className="ib-fees-wave" />

          <div className="ib-fees-contact-content">
            <div className="ib-fees-contact-left">
              <div className="ib-fees-course-heading">
                <h3>
                  Online
                  <br />
                  Investment
                  <br />
                  Banking
                  <br />
                  Course
                </h3>

                <a href={contactPath} className="ib-fees-enrol-tag">
                  🎓 Enrol Now
                </a>
              </div>

              <div className="ib-fees-divider" />

              <h2>Contact Us</h2>

              <p>Request the latest fees &amp; finance options</p>

              <a href={contactPath} className="ib-fees-button">
                View Fees &amp; Finance
                <br />
                Options <ArrowRight size={17} />
              </a>
            </div>

            <div className="ib-fees-contact-right">
              <ul>
                {courseBenefits.map((benefit) => (
                  <li key={benefit}>
                    <span className="ib-fees-bullet">◆</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
