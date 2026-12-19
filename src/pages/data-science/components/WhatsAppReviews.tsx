
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./WhatsAppReviews.css";

const reviews = [
  {
    image: "/images/whatsapp-review-1.webp",
    alt: "Data Science student WhatsApp review 1",
  },
  {
    image: "/images/whatsapp-review-2.webp",
    alt: "Data Science student WhatsApp review 2",
  },
  {
    image: "/images/whatsapp-review-3.webp",
    alt: "Data Science student WhatsApp review 3",
  },
  {
    image: "/images/whatsapp-review-4.webp",
    alt: "Data Science student WhatsApp review 4",
  },
  {
    image: "/images/whatsapp-review-5.webp",
    alt: "Data Science student WhatsApp review 5",
  },
  {
    image: "/images/whatsapp-review-6.webp",
    alt: "Data Science student WhatsApp review 6",
  },
];

export default function WhatsAppReviews() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left: direction === "right" ? 220 : -220,
      behavior: "smooth",
    });
  };

  return (
    <section className="ds-whatsapp-section">
      <div className="ds-whatsapp-container">

        {/* HEADING */}
        <div className="ds-whatsapp-heading">
          <h2>Some Program Reviews From Our Students</h2>
        </div>

        {/* REVIEW CAROUSEL */}
        <div className="ds-whatsapp-slider-wrapper">

          <button
            className="ds-whatsapp-arrow ds-whatsapp-arrow-left"
            onClick={() => scroll("left")}
            aria-label="Previous reviews"
          >
            <ChevronLeft size={24} />
          </button>

          <div className="ds-whatsapp-slider" ref={sliderRef}>
            <div className="ds-whatsapp-track">
              {reviews.map((review, index) => (
                <div className="ds-whatsapp-review-card" key={index}>
                  <img
                    src={review.image}
                    alt={review.alt}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>

          <button
            className="ds-whatsapp-arrow ds-whatsapp-arrow-right"
            onClick={() => scroll("right")}
            aria-label="Next reviews"
          >
            <ChevronRight size={24} />
          </button>

        </div>
      </div>
    </section>
  );
}
