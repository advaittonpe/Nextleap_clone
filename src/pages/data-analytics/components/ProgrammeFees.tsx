
import "./ProgrammeFees.css";
import { getContactPath } from "../../../utils/contactPath";

const paymentOptions = [
  {
    id: 1,
    title: "One-Time Payment",
    description:
      "Pay the full programme fee upfront and begin your learning journey immediately.",
    icon: "diamond",
  },
  {
    id: 2,
    title: "Monthly Instalments",
    description:
      "Spread the cost with manageable monthly payment plans designed for working professionals and students.",
    icon: "shield",
  },
  {
    id: 3,
    title: "Flexible Finance Options",
    description:
      "Additional finance options may be available, subject to eligibility and programme availability.",
    icon: "crown",
  },
];

const programmeBenefits = [
  "Flexible Payment Plans",
  "Monthly Instalments Available",
  "Expert Mentor Support",
  "Career Guidance Included",
  "Industry-Recognised Certification",
];

function PaymentIcon({ type }: { type: string }) {
  if (type === "diamond") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path
          d="M10 17 17 8h14l7 9-14 22L10 17Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="m10 17 28 0M17 8l7 9 7-9M17 17l7 22 7-22"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (type === "shield") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path
          d="M24 5 39 11v11c0 10-6 17-15 21C15 39 9 32 9 22V11L24 5Z"
          fill="currentColor"
        />
        <path
          d="m24 14 2.8 5.8 6.4.9-4.6 4.5 1.1 6.4-5.7-3-5.7 3 1.1-6.4-4.6-4.5 6.4-.9L24 14Z"
          fill="#ffffff"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path
        d="m6 16 8 5 10-13 10 13 8-5-4 20H10L6 16Z"
        fill="currentColor"
      />
      <circle cx="24" cy="27" r="5" fill="#ffffff" />
      <path
        d="M10 40h28"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function ProgrammeFees() {
  const contactPath = getContactPath();
  return (
    <section className="programme-fees-section">
      <div className="programme-fees-container">

        {/* LEFT: PAYMENT OPTIONS */}

        <div className="programme-fees-left">

          <span className="programme-fees-label">
            PROGRAMME FEES
          </span>

          <h2 className="programme-fees-title">
            Flexible Payment
            <br />
            Options
          </h2>

          <p className="programme-fees-description">
            Invest in your future with flexible payment plans
            designed to make learning more accessible. Speak
            with our admissions team to explore the option
            that best suits your needs.
          </p>

          <div className="payment-options-list">
            {paymentOptions.map((option) => (
              <article className="payment-option" key={option.id}>

                <div className={`payment-option-icon payment-icon-${option.icon}`}>
                  <PaymentIcon type={option.icon} />
                </div>

                <div className="payment-option-content">
                  <h3>{option.title}</h3>
                  <p>{option.description}</p>
                </div>

              </article>
            ))}
          </div>
        </div>

        {/* RIGHT: CONTACT AND BENEFITS PANEL */}

        <div className="programme-contact-panel">

          <div className="programme-contact-left">

            <div className="programme-course-heading">
              <h3>
                Online
                <br />
                Data
                <br />
                Analytics
                <br />
                Course
              </h3>

              <a
                href={contactPath}
                className="programme-mini-enrol"
              >
                <span>🎓</span> Enrol Now
              </a>
            </div>

            <div className="programme-panel-divider" />

            <h2>Contact Us</h2>

            <p>
              Request the latest fees &amp; finance
              options
            </p>

            <a
              href={contactPath}
              className="programme-fees-button"
            >
              View Fees &amp; Finance
              <br />
              Options <span>→</span>
            </a>
          </div>

          <div className="programme-contact-right">
            <ul>
              {programmeBenefits.map((benefit) => (
                <li key={benefit}>
                  <span className="programme-benefit-bullet" />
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
