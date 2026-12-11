
import { useEffect, useState } from "react";
import { Play, X } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import "./TestimonialsSection.css";

interface VideoTestimonial {
  type: "video";
  name: string;
  video: string;
}

interface TextTestimonial {
  type: "text";
  review: string;
  name: string;
  role: string;
}

type Testimonial = VideoTestimonial | TextTestimonial;

const testimonials: Testimonial[] = [
  {
    type: "video",
    name: "Harshvardhini",
    video: "/assets/testimonials/harshvardhini.mp4",
  },
  {
    type: "text",
    review:
      "I had zero background in data analytics and always felt it was too technical for me. But this bootcamp made everything simple and easy to follow. The way AI tools like ChatGPT were used to explain concepts really helped me understand faster without getting overwhelmed.",
    name: "Jack Davies",
    role: "Student",
  },
  {
    type: "video",
    name: "Anushree Mishra",
    video: "/assets/testimonials/anushree-mishra.mp4",
  },
  {
    type: "text",
    review:
      "The best part was how beginner-friendly everything was. I was always scared of SQL and Excel, but the instructor explained things step by step in a very simple way. I finally feel confident that I can continue learning data analytics on my own.",
    name: "Oliver Smith",
    role: "Career Switcher",
  },
  {
    type: "text",
    review:
      "Using ChatGPT for data analysis was honestly a game changer for me. Instead of getting stuck on formulas and queries, I could actually understand what was happening. I didn't expect to learn this much.",
    name: "Thomas Evans",
    role: "UK",
  },
  {
    type: "text",
    review:
      "Everything was explained in a very practical and simple way. I liked how we focused on understanding instead of memorizing. Now I feel much more confident about starting my journey in data analytics.",
    name: "Olivia Taylor",
    role: "Beginner",
  },
  {
    type: "text",
    review:
      "This was perfect for beginners like me. The live sessions, examples, and AI tools made everything easy to follow. I never felt lost during the sessions, which is rare for online learning.",
    name: "Amelia Jones",
    role: "Student",
  },
  {
    type: "text",
    review:
      "I was always confused about where to start with data analytics. This bootcamp gave me a clear direction and removed a lot of confusion. It's a great first step if you're just getting started.",
    name: "James Wilson",
    role: "Career Switcher",
  },
];

function VideoCard({
  testimonial,
  onPlay,
}: {
  testimonial: VideoTestimonial;
  onPlay: (video: string, name: string) => void;
}) {
  return (
    <button
      type="button"
      className="testimonial-card testimonial-video-card"
      onClick={() => onPlay(testimonial.video, testimonial.name)}
      aria-label={`Play video testimonial from ${testimonial.name}`}
    >
      <div className="testimonial-video-art">
        <div className="circuit-board">
          <div className="circuit-chip">
            <span>DATA</span>
          </div>
        </div>
      </div>

      <span className="testimonial-play-button">
        <Play size={24} fill="currentColor" />
      </span>

      <span className="testimonial-video-name">
        {testimonial.name}
      </span>
    </button>
  );
}

function TextCard({
  testimonial,
}: {
  testimonial: TextTestimonial;
}) {
  return (
    <article className="testimonial-card testimonial-text-card">
      <FaLinkedin className="testimonial-linkedin-icon" />

      <p className="testimonial-review">
        {testimonial.review}
      </p>

      <div className="testimonial-author">
        <strong>{testimonial.name}, {testimonial.role}</strong>
      </div>
    </article>
  );
}

export default function TestimonialsSection() {
  const [activeVideo, setActiveVideo] = useState<{
    src: string;
    name: string;
  } | null>(null);

  useEffect(() => {
    if (!activeVideo) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveVideo(null);
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [activeVideo]);

  const playVideo = (src: string, name: string) => {
    setActiveVideo({ src, name });
  };

  return (
    <section className="testimonials-section">
      <div className="testimonials-container">

        <header className="testimonials-heading">
          <span>HEAR IT FROM THEM</span>
          <h2>See what's possible here</h2>
        </header>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            testimonial.type === "video" ? (
              <VideoCard
                key={index}
                testimonial={testimonial}
                onPlay={playVideo}
              />
            ) : (
              <TextCard
                key={index}
                testimonial={testimonial}
              />
            )
          ))}
        </div>
      </div>

      {activeVideo && (
        <div
          className="testimonial-modal"
          onClick={() => setActiveVideo(null)}
          role="presentation"
        >
          <div
            className="testimonial-modal-content"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeVideo.name} video testimonial`}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="testimonial-modal-close"
              onClick={() => setActiveVideo(null)}
              aria-label="Close video"
            >
              <X size={25} />
            </button>

            <h3>{activeVideo.name}</h3>

            <video
              key={activeVideo.src}
              src={activeVideo.src}
              controls
              autoPlay
              playsInline
            >
              Your browser does not support video playback.
            </video>
          </div>
        </div>
      )}
    </section>
  );
}
