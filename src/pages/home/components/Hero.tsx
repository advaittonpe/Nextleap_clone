
import { ArrowRight } from "lucide-react";
import "./Hero.css";

const partners = [
  { name: "Microsoft", type: "microsoft" },
  { name: "UKRLP", type: "ukrlp" },
  { name: "NVIDIA", type: "nvidia" },
  { name: "ico.", type: "ico" },
];

export default function Hero() {
  return (
    <section className="homepage-hero">
      <div className="hero-background-glow" />
      <div className="hero-light-arc" />

      <div className="hero-content">

        <div className="hero-label">
          <span>NextLeap Education</span>
        </div>

        <h1 className="hero-heading">
          Build job-ready skills in
          <br />
          technology
        </h1>

        <div className="hero-highlight">
          Data, AI &amp; Cyber Security
        </div>

        <p className="hero-description">
          NextLeap Education helps career changers and working professionals
          build job-ready skills in Data Analytics, Data Science, Generative AI
          and Cyber Security through expert-led learning, practical projects
          and career support. Choose live learning or study at your own pace.
        </p>

        <div className="hero-buttons">
          <a href="/uk#programmes" className="hero-button hero-button-light">
            Explore Programmes
            <ArrowRight size={19} />
          </a>

          <a href="/uk/contact-us" className="hero-button hero-button-blue">
            Book a Strategy Call
            <ArrowRight size={19} />
          </a>
        </div>
      </div>

      {/* Microsoft partner badge */}
      <div className="microsoft-partner-badge">
        <span className="badge-small">MICROSOFT EDUCATION</span>
        <strong>Global Training</strong>
        <strong>Partner</strong>
        <span className="badge-globe">◎</span>
        <span className="badge-microsoft">
          <i />
          Microsoft
        </span>
      </div>

      {/* Partner logos */}
      <div className="hero-partners">
        {partners.map((partner) => (
          <div
            key={partner.name}
            className={`hero-partner-logo ${partner.type}`}
          >
            {partner.type === "microsoft" && (
              <>
                <span className="microsoft-grid">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                <strong>Microsoft</strong>
              </>
            )}

            {partner.type === "ukrlp" && (
              <>
                <strong>UKRLP</strong>
                <span className="partner-flag">🇬🇧</span>
              </>
            )}

            {partner.type === "nvidia" && (
              <>
                <span className="nvidia-mark">◉</span>
                <strong>NVIDIA.</strong>
              </>
            )}

            {partner.type === "ico" && (
              <>
                <strong>ico.</strong>
                <small>Information Commissioner's Office</small>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
