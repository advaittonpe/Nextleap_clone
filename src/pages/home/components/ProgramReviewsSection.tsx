
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./ProgramReviewsSection.css";

interface ChatMessage {
  text: string;
  type: "sent" | "received";
  time: string;
}

interface Review {
  id: number;
  time: string;
  phone: string;
  messages: ChatMessage[];
}

const reviews: Review[] = [
  {
    id: 1,
    time: "09:30 PM",
    phone: "+44 7XXX XXX",
    messages: [
      {
        text: "Hey! How's your experience been with NextLeap's Data Analytics + Generative AI program?",
        type: "sent",
        time: "08:10 pm",
      },
      {
        text: "Hey! It's been really interesting, especially with how they've included Generative AI. What I liked is that it's not just about using AI tools, but understanding how they actually fit into data workflows.",
        type: "received",
        time: "08:13 pm",
      },
      {
        text: "Mentors also helped connect traditional analytics with Gen AI use cases. Now I feel I understand how things are evolving in the industry.",
        type: "received",
        time: "08:15 pm",
      },
    ],
  },
  {
    id: 2,
    time: "08:00 PM",
    phone: "+44 7XXX XXX",
    messages: [
      {
        text: "Hey! Just wanted your honest take — how's your experience been with NextLeap's Data Science course?",
        type: "sent",
        time: "07:00 pm",
      },
      {
        text: "Hey! Tbh, I was a bit unsure before joining NextLeap, but it turned out to be a good decision.",
        type: "received",
        time: "07:10 pm",
      },
      {
        text: "The way they connect basics to advanced topics helped me a lot, especially in understanding Python and data handling.",
        type: "received",
        time: "07:11 pm",
      },
      {
        text: "I also liked that they focus on thinking approach, not just tools.",
        type: "received",
        time: "07:14 pm",
      },
      {
        text: "Now I feel I actually understand what I'm doing.",
        type: "received",
        time: "07:15 pm",
      },
    ],
  },
  {
    id: 3,
    time: "01:00 PM",
    phone: "+44 7XXX XXX",
    messages: [
      {
        text: "Hey! Randomly asking — was joining NextLeap actually worth it for Data Analytics?",
        type: "sent",
        time: "12:05 pm",
      },
      {
        text: "Haha yeah, I had the same doubt before joining. But honestly, it turned out to be quite useful, especially the way they teach with real datasets.",
        type: "received",
        time: "12:11 pm",
      },
      {
        text: "Now I feel more confident actually working on problems instead of just watching tutorials.",
        type: "received",
        time: "12:13 pm",
      },
      {
        text: "❤️",
        type: "received",
        time: "12:13 pm",
      },
      {
        text: "Wow! That's great. Thank you for the feedback.",
        type: "sent",
        time: "12:30 pm",
      },
    ],
  },
  {
    id: 4,
    time: "01:04 PM",
    phone: "+44 7XXX XXX",
    messages: [
      {
        text: "Hey, what's up?",
        type: "sent",
        time: "12:04 pm",
      },
      {
        text: "Real question — did NextLeap actually help you understand Data Analytics or just basics?",
        type: "sent",
        time: "12:14 pm",
      },
      {
        text: "Honestly, it went beyond basics. At NextLeap, I liked how they focused on problem solving, not just tools. Like even dashboards and SQL made more sense when applied to real cases.",
        type: "received",
        time: "12:27 pm",
      },
      {
        text: "Mentors also helped connect everything instead of keeping it separate.",
        type: "received",
        time: "12:29 pm",
      },
      {
        text: "Now I feel like I can actually work with data.",
        type: "received",
        time: "12:29 pm",
      },
    ],
  },
  {
    id: 5,
    time: "11:20 AM",
    phone: "+44 7XXX XXX",
    messages: [
      {
        text: "Hey, what's up?",
        type: "sent",
        time: "11:00 am",
      },
      {
        text: "Nothing much, you?",
        type: "received",
        time: "11:01 am",
      },
      {
        text: "Hey! How was your experience with the Data Analytics course?",
        type: "sent",
        time: "11:02 am",
      },
      {
        text: "Hey! It's been quite helpful actually, better than I expected.",
        type: "received",
        time: "11:05 am",
      },
      {
        text: "I feel more confident now, especially with how to approach real data problems and interviews.",
        type: "received",
        time: "11:06 am",
      },
      {
        text: "Overall, I feel much more confident with my skills and job preparation.",
        type: "received",
        time: "11:10 am",
      },
    ],
  },
  {
    id: 6,
    time: "09:30 PM",
    phone: "+44 7XXX XXX",
    messages: [
      {
        text: "Hey! Just wanted to know how your experience with NextLeap's program has been till now?",
        type: "sent",
        time: "08:10 pm",
      },
      {
        text: "Hey! It's been quite good actually.",
        type: "received",
        time: "08:13 pm",
      },
      {
        text: "When I started I was confused about what and which skills actually mattered. The course helped explain everything step by step.",
        type: "received",
        time: "08:16 pm",
      },
      {
        text: "Mentors were helpful whenever I got stuck, especially with projects and dashboards.",
        type: "received",
        time: "08:18 pm",
      },
    ],
  },
];

function WhatsAppReviewCard({ review }: { review: Review }) {
  return (
    <article className="program-review-card">

      <div className="program-review-status">
        <span>{review.time}</span>
        <span>5G ▰ ▴</span>
      </div>

      <div className="program-review-header">
        <span className="program-review-back">‹</span>

        <div className="program-review-avatar">
          <span>●</span>
        </div>

        <div className="program-review-contact">
          <strong>{review.phone}</strong>
          <span>Online</span>
        </div>

        <span className="program-review-header-icon">▣</span>
        <span className="program-review-header-icon">☎</span>
        <span className="program-review-menu">⋮</span>
      </div>

      <div className="program-review-chat">
        <div className="program-review-date">
          TODAY
        </div>

        {review.messages.map((message, index) => (
          <div
            key={index}
            className={`program-review-message ${
              message.type === "sent" ? "sent" : "received"
            }`}
          >
            <p>{message.text}</p>
            <span>{message.time} {message.type === "sent" ? "✓✓" : ""}</span>
          </div>
        ))}
      </div>

      <div className="program-review-input">
        <span>☻</span>
        <div>Message</div>
        <span>⌁</span>
        <span>◉</span>
        <span>🎙</span>
      </div>

    </article>
  );
}

export default function ProgramReviewsSection() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollSlider = (direction: "left" | "right") => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left: direction === "left" ? -430 : 430,
      behavior: "smooth",
    });
  };

  return (
    <section className="program-reviews-section">

      <div className="program-reviews-container">

        <h2 className="program-reviews-heading">
          Some Program Reviews From Our Students
        </h2>

        <div className="program-reviews-slider-wrapper">

          <button
            type="button"
            className="program-reviews-arrow left"
            onClick={() => scrollSlider("left")}
            aria-label="Previous reviews"
          >
            <ChevronLeft size={23} />
          </button>

          <div
            className="program-reviews-slider"
            ref={sliderRef}
          >
            {reviews.map((review) => (
              <WhatsAppReviewCard
                key={review.id}
                review={review}
              />
            ))}
          </div>

          <button
            type="button"
            className="program-reviews-arrow right"
            onClick={() => scrollSlider("right")}
            aria-label="Next reviews"
          >
            <ChevronRight size={23} />
          </button>

        </div>

      </div>
    </section>
  );
}
