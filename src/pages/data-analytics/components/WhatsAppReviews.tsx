
import { useRef } from "react";
import "./WhatsAppReviews.css";

const reviews = [
  {
    id: 1,
    image: "/images/whatsapp-review-1.webp",
    alt: "Student WhatsApp review about the Data Analytics and Generative AI programme",
  },
  {
    id: 2,
    image: "/images/whatsapp-review-2.webp",
    alt: "Student WhatsApp review about the Data Science course",
  },
  {
    id: 3,
    image: "/images/whatsapp-review-3.webp",
    alt: "Student feedback about learning data analytics",
  },
  {
    id: 4,
    image: "/images/whatsapp-review-4.webp",
    alt: "Student feedback about practical learning",
  },
  {
    id: 5,
    image: "/images/whatsapp-review-5.webp",
    alt: "Student feedback about the Data Analytics course",
  },
  {
    id: 6,
    image: "/images/whatsapp-review-6.webp",
    alt: "Student feedback about career preparation",
  },
];

export default function WhatsAppReviews() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollReviews = (direction: "left" | "right") => {
    if (!trackRef.current) return;

    const amount = trackRef.current.clientWidth * 0.8;

    trackRef.current.scrollBy({
      left: direction === "right" ? amount : -amount,
      behavior: "smooth",
    });
  };

  return (
    <section className="whatsapp-reviews-section">
      <div className="whatsapp-reviews-container">

        <header className="whatsapp-reviews-heading">
          <h2>Some Program Reviews From Our Students</h2>
        </header>

        <div className="whatsapp-reviews-wrapper">

          <button
            className="whatsapp-nav whatsapp-nav-left"
            onClick={() => scrollReviews("left")}
            aria-label="Previous reviews"
            type="button"
          >
            &#8249;
          </button>

          <div
            className="whatsapp-reviews-track"
            ref={trackRef}
          >
            {reviews.map((review) => (
              <article
                className="whatsapp-review-card"
                key={review.id}
              >
                <img
                  src={review.image}
                  alt={review.alt}
                  loading="lazy"
                />
              </article>
            ))}
          </div>

          <button
            className="whatsapp-nav whatsapp-nav-right"
            onClick={() => scrollReviews("right")}
            aria-label="Next reviews"
            type="button"
          >
            &#8250;
          </button>

        </div>
      </div>
    </section>
  );
}
