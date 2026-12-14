
import "./Testimonials.css";

const testimonials = [
  {
    type: "video",
    name: "Harshvardhini",
    image: "/images/testimonial-video.webp",
  },
  {
    type: "text",
    quote:
      "I had zero background in data analytics and always felt it was too technical for me. But this bootcamp made everything simple and easy to follow. The way AI tools like ChatGPT were used to explain concepts really helped me understand faster without getting overwhelmed.",
    author: "Jack Davies, Student",
  },
  {
    type: "video",
    name: "Anushree Mishra",
    image: "/images/testimonial-video.webp",
  },
  {
    type: "text",
    quote:
      "The best part was how beginner-friendly everything was. I was always scared of SQL and Excel, but the instructor explained things step by step in a very simple way. I finally feel confident that I can continue learning data analytics on my own.",
    author: "Oliver Smith, Career Switcher",
  },
  {
    type: "text",
    quote:
      "Using ChatGPT for data analysis was honestly a game changer for me. Instead of getting stuck on formulas and queries, I could actually understand what was happening. I didn't expect to learn this much.",
    author: "Thomas Evans, UK",
  },
  {
    type: "text",
    quote:
      "Everything was explained in a very practical and simple way. I liked how we focused on understanding instead of memorizing. Now I feel much more confident about starting my journey in data analytics.",
    author: "Olivia Taylor, Beginner",
  },
  {
    type: "text",
    quote:
      "This was perfect for beginners like me. The live sessions, examples, and AI tools made everything easy to follow. I never felt lost during the sessions, which is rare for online learning.",
    author: "Amelia Jones, Student",
  },
  {
    type: "text",
    quote:
      "I was always confused about where to start with data analytics. This bootcamp gave me a clear direction and removed a lot of confusion. It's a great first step if you're just getting started.",
    author: "James Wilson, Career Switcher",
  },
];

function LinkedInIcon() {
  return (
    <span className="testimonial-linkedin" aria-label="LinkedIn">
      in
    </span>
  );
}

export default function Testimonials() {
  return (
    <section className="testimonials-section">
      <div className="testimonials-container">

        <header className="testimonials-heading">
          <span>HEAR IT FROM THEM</span>
          <h2>See what's possible here</h2>
        </header>

        <div className="testimonials-grid">
          {testimonials.map((item, index) => (
            <article
              key={index}
              className={`testimonial-card ${
                item.type === "video"
                  ? "testimonial-video-card"
                  : "testimonial-text-card"
              }`}
            >
              {item.type === "video" ? (
                <>
                  <img
                    src={item.image}
                    alt={`${item.name} testimonial video`}
                    className="testimonial-video-image"
                  />

                  <button
                    className="testimonial-play-button"
                    type="button"
                    aria-label={`Play ${item.name}'s testimonial`}
                  >
                    <span />
                  </button>

                  <div className="testimonial-video-name">
                    {item.name}
                  </div>
                </>
              ) : (
                <>
                  <LinkedInIcon />

                  <p className="testimonial-quote">
                    {item.quote}
                  </p>

                  <h3 className="testimonial-author">
                    {item.author}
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
