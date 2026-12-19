
import { useState } from "react";
import "./WhoIsThisFor.css";

const audiences = [
  {
    title: "Professionals Entering Supply Chain",
    description:
      "Build a strong foundation in procurement, logistics, inventory and supply chain operations.",
  },
  {
    title: "Operations Professionals Looking to Upskill",
    description:
      "Improve operational efficiency with better planning, analytics and supply chain management skills.",
  },
  {
    title: "Finance & Sales Professionals Moving into Supply Chain",
    description:
      "Understand supply chain costs, demand planning, procurement and the financial impact of logistics.",
  },
  {
    title: "Early-Career Practitioners Building a Foundation",
    description:
      "Develop practical knowledge and industry-ready skills to begin your career in supply chain management.",
  },
  {
    title: "Business Owners Managing Sourcing and Logistics",
    description:
      "Learn to manage suppliers, inventory, transportation and logistics costs more effectively.",
  },
];

export default function WhoIsThisFor() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="scl-audience">
      <div className="scl-audience-container">

        <div className="scl-audience-image">
          <img
            src="/images/supply-chain-audience.webp"
            alt="Shipping containers and port logistics"
          />
        </div>

        <div className="scl-audience-content">

          <div className="scl-audience-label">
            WHO IS THIS PROGRAMME FOR?
          </div>

          <h2>Is This Programme Right for You?</h2>

          <p className="scl-audience-description">
            This course is pitched at basic-to-intermediate level,
            so you can start without a supply chain background.
          </p>

          <div className="scl-audience-list">
            {audiences.map((audience, index) => (
              <div
                key={index}
                className={`scl-audience-item ${
                  activeIndex === index ? "active" : ""
                }`}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    setActiveIndex(index);
                  }
                }}
              >
                <span className="scl-audience-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="scl-audience-title">
                  {audience.title}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
