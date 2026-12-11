
import {
  ArrowRight,
  Mic,
  Pencil,
  Sparkles,
} from "lucide-react";
import "./UpcomingEvents.css";

const webinars = [
  "Industry expert sessions",
  "Career Q&A discussions",
  "Emerging technology insights",
];

const workshops = [
  "Practical demonstrations",
  "Networking opportunities",
  "Career guidance sessions",
];

export default function UpcomingEvents() {
  return (
    <section className="upcoming-events-section">
      <div className="upcoming-events-container">

        <header className="upcoming-events-heading">
          <span className="upcoming-events-eyebrow">
            UPCOMING EVENTS
          </span>
          <h2>Learn, Explore &amp; Grow</h2>
        </header>

        <div className="upcoming-events-grid">

          {/* LEFT FEATURED EVENTS CARD */}

          <article className="event-feature-card">
            <div className="event-feature-background" />

            <div className="event-feature-content">

              <h3>Join Our Live<br />Bootcamps &amp; Events</h3>

              <div className="event-feature-divider" />

              <div className="featured-event-item">
                <div className="featured-event-icon">
                  <Mic size={27} strokeWidth={1.6} />
                  <Sparkles size={12} />
                </div>

                <div>
                  <h4>AI &amp; Data Analytics Bootcamp</h4>
                  <p>
                    Explore AI, Data Analytics, and industry
                    trends through practical learning, live
                    demonstrations, and expert-led sessions.
                  </p>
                </div>
              </div>

              <div className="featured-event-item">
                <div className="featured-event-icon">
                  <Pencil size={26} strokeWidth={1.6} />
                  <Sparkles size={12} />
                </div>

                <div>
                  <h4>Free Career Strategy Session</h4>
                  <p>
                    Meet our career advisors to discuss your
                    goals, choose the right programme, and
                    plan your journey into tech.
                  </p>
                </div>
              </div>

            </div>
          </article>

          {/* MIDDLE WEBINAR CARD */}

          <article className="event-info-card webinar-card">

            <div className="event-art webinar-art">
              <div className="webinar-planet" />
              <Sparkles className="webinar-sparkle" size={25} />
            </div>

            <div className="event-info-content">
              <h3>Live Expert<br />Webinars</h3>

              <ul>
                {webinars.map((item) => (
                  <li key={item}>
                    <Sparkles size={15} fill="currentColor" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="#contact"
              className="event-card-link"
            >
              RESERVE YOUR SPOT <ArrowRight size={16} />
            </a>

          </article>

          {/* RIGHT WORKSHOP CARD */}

          <article className="event-info-card workshop-card">

            <div className="event-art workshop-art">
              <div className="workshop-orb" />
            </div>

            <div className="event-info-content">
              <h3>Hands-On Workshops<br />&amp; Networking</h3>

              <ul>
                {workshops.map((item) => (
                  <li key={item}>
                    <Sparkles size={15} fill="currentColor" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="#events"
              className="event-explore-link"
            >
              <span>Explore</span>
              <strong>Upcoming Events and Workshops</strong>
            </a>

          </article>

        </div>
      </div>
    </section>
  );
}
