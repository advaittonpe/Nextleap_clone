
import { useState } from "react";
import "./CareerSupportSection.css";

const careerItems = [
  {
    title: "Personalised career guidance",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1000",
    alt: "Career professionals discussing opportunities",
  },
  {
    title: "CV and LinkedIn optimisation",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1000",
    alt: "Professional reviewing career documents",
  },
  {
    title: "Mock interviews",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1000",
    alt: "Professional interview meeting",
  },
  {
    title: "Portfolio and project reviews",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000",
    alt: "Professional presenting a portfolio",
  },
  {
    title: "Career workshops",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1000",
    alt: "Professionals attending a workshop",
  },
  {
    title: "Job search strategies",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000",
    alt: "Professional working on a computer",
  },
];

export default function CareerSupportSection() {
  const [activeIndex, setActiveIndex] = useState(1);

  const activeItem = careerItems[activeIndex];

  return (
    <section className="career-support-section">
      <div className="career-support-container">

        {/* LEFT IMAGE */}

        <div className="career-support-image-wrapper">
          <img
            key={activeItem.image}
            src={activeItem.image}
            alt={activeItem.alt}
            className="career-support-image"
          />
        </div>

        {/* RIGHT CONTENT */}

        <div className="career-support-content">

          <span className="career-support-eyebrow">
            HOW WE HELP YOU GET HIRED
          </span>

          <h2>
            From Learning to Landing Your
            <br className="career-desktop-break" />
            Next Opportunity
          </h2>

          <div className="career-support-list">

            {careerItems.map((item, index) => (
              <button
                type="button"
                key={item.title}
                className={`career-support-item ${
                  activeIndex === index ? "active" : ""
                }`}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                aria-pressed={activeIndex === index}
              >
                <span className="career-item-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="career-item-title">
                  {item.title}
                </span>
              </button>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
}
