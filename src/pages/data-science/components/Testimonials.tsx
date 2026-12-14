
import { Play  } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import "./Testimonials.css";

const testimonials = [
  {
    type: "video",
    name: "Harshvardhini",
    image: "/images/ds-testimonial-1.jpg",
  },
  {
    type: "text",
    quote:
      "I had zero background in data science and always felt it was too technical for me. But this bootcamp made everything simple and easy to follow. The way AI tools like ChatGPT were used to explain concepts really helped me understand faster without getting overwhelmed.",
    name: "Jack Davies, Student",
  },
  {
    type: "video",
    name: "Anushree Mishra",
    image: "/images/ds-testimonial-2.jpg",
  },
  {
    type: "text",
    quote:
      "The best part was how beginner-friendly everything was. I was always scared of Python and statistics, but the instructor explained things step by step in a very simple way. I finally feel confident that I can continue learning data science on my own.",
    name: "Oliver Smith, Career Switcher",
  },
  {
    type: "text",
    quote:
      "Using ChatGPT for data analysis was honestly a game changer for me. Instead of getting stuck on formulas and queries, I could actually understand what was happening. I didn't expect to learn this much.",
    name: "Thomas Evans, UK",
  },
  {
    type: "text",
    quote:
      "Everything was explained in a very practical and simple way. I liked how we focused on understanding instead of memorizing. Now I feel much more confident about starting my journey in data science.",
    name: "Olivia Taylor, Beginner",
  },
  {
    type: "text",
    quote:
      "This was perfect for beginners like me. The live sessions, examples, and AI tools made everything easy to follow. I never felt lost during the sessions, which is rare for online learning.",
    name: "Amelia Jones, Student",
  },
  {
    type: "text",
    quote:
      "I was always confused about where to start with data science. This bootcamp gave me a clear direction and removed a lot of confusion. It's a great first step if you're just getting started.",
    name: "James Wilson, Career Switcher",
  },
];

export default function Testimonials() {
  return (
    <section className="ds-testimonials-section">
      <div className="ds-testimonials-container">

        {/* HEADING */}
        <div className="ds-testimonials-heading">
          <span>HEAR IT FROM THEM</span>
          <h2>See what's possible here</h2>
        </div>

        {/* TESTIMONIAL GRID */}
        <div className="ds-testimonials-grid">
          {testimonials.map((item, index) => (
            <article
              className={`ds-testimonial-card ${
                item.type === "video"
                  ? "ds-testimonial-video"
                  : "ds-testimonial-text"
              }`}
              key={`${item.name}-${index}`}
            >
              {item.type === "video" ? (
                <>
                  <img
                    className="ds-testimonial-image"
                    src={item.image}
                    alt={`${item.name} testimonial`}
                  />

                  <div className="ds-testimonial-image-overlay" />

                  <div className="ds-testimonial-play">
                    <Play size={22} fill="currentColor" />
                  </div>

                  <span className="ds-testimonial-video-name">
                    {item.name}
                  </span>
                </>
              ) : (
                <>
                  <FaLinkedin className="ds-testimonial-linkedin" />

                  <p className="ds-testimonial-quote">
                    {item.quote}
                  </p>

                  <h3 className="ds-testimonial-author">
                    {item.name}
                  </h3>
                </>
              )}
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
