
import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import "./HiringPartners.css";

const partners = [
  { name: "Airbnb", image: "/assets/partners/airbnb.svg" },
  { name: "Deliveroo", image: "/assets/partners/deliveroo.svg" },
  { name: "Pfizer", image: "/assets/partners/Pfizer.webp" },
  { name: "Sky", image: "/assets/partners/Sky.webp" },
  { name: "Stripe", image: "/assets/partners/stripe.png" },
  { name: "Walmart", image: "/assets/partners/walmart.svg" },
];

const MAX_INDEX = partners.length - 4;

export default function HiringPartners() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = () => {
    setCurrentIndex((current) =>
      current >= MAX_INDEX ? 0 : current + 1
    );
  };

  const previousSlide = () => {
    setCurrentIndex((current) =>
      current <= 0 ? MAX_INDEX : current - 1
    );
  };

  useEffect(() => {
    if (isPaused) return;

    const interval = window.setInterval(() => {
      setCurrentIndex((current) =>
        current >= MAX_INDEX ? 0 : current + 1
      );
    }, 3000);

    return () => window.clearInterval(interval);
  }, [isPaused]);

  return (
    <section className="hiring-partners-section">
      <div className="hiring-partners-container">

        <div className="hiring-heading">
          <span className="hiring-eyebrow">
            CAREER OPPORTUNITIES
          </span>

          <h2>Our Hiring Partners</h2>

          <p>
            A selection of leading organisations across industries,
            with many more employers to explore.
          </p>
        </div>

        <div className="hiring-carousel-controls">
          <button
            type="button"
            className="carousel-control"
            onClick={previousSlide}
            aria-label="Previous partners"
          >
            <ChevronLeft size={19} />
          </button>

          <button
            type="button"
            className="carousel-pause"
            onClick={() => setIsPaused((paused) => !paused)}
            aria-label={isPaused ? "Play carousel" : "Pause carousel"}
          >
            {isPaused ? <Play size={13} /> : <Pause size={13} />}
            <span>{isPaused ? "Play" : "Pause"}</span>
          </button>

          <button
            type="button"
            className="carousel-control"
            onClick={nextSlide}
            aria-label="Next partners"
          >
            <ChevronRight size={19} />
          </button>
        </div>

        <div
          className="hiring-carousel"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className="hiring-carousel-track"
            style={{
              transform: `translateX(-${currentIndex * (100 / partners.length)}%)`,
            }}
          >
            {partners.map((partner) => (
              <div
                className="hiring-partner-item"
                key={partner.name}
              >
                <div className="partner-logo-card">
                  <img
                    src={partner.image}
                    alt={`${partner.name} logo`}
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="hiring-carousel-indicators">
          {Array.from({ length: MAX_INDEX + 1 }, (_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              className={
                currentIndex === index
                  ? "carousel-dot active"
                  : "carousel-dot"
              }
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
