
import { ArrowRight } from "lucide-react";
import "./Hero.css";
import { getContactPath } from "../../../utils/contactPath";

export default function Hero() {
  const contactPath = getContactPath();
  return (
    <section className="homepage-hero">

      {/* Background effects */}
      <div className="hero-background-glow" />
      <div className="hero-light-arc" />

      {/* Hero content */}
      <div className="hero-content">

        {/* Brand label */}
        <div className="hero-label">
          <span>NextLeap Education</span>
        </div>

        {/* Main heading */}
        <h1 className="hero-heading">
          Build job-ready skills in
          <br />
          technology
        </h1>

        {/* Gradient highlight */}
        <div className="hero-highlight">
          Data, AI &amp; Cyber Security
        </div>

        {/* Description */}
        <p className="hero-description">
          NextLeap Education helps career changers and working professionals
          build job-ready skills in Data Analytics, Data Science, Generative AI
          and Cyber Security through expert-led learning, practical projects
          and career support. Choose live learning or study at your own pace.
        </p>

        {/* CTA buttons */}
        <div className="hero-buttons">
          <a
            href="/uk#programmes"
            className="hero-button hero-button-light"
          >
            Explore Programmes
            <ArrowRight size={19} />
          </a>

          <a
            href={contactPath}
            className="hero-button hero-button-blue"
          >
            Book a Strategy Call
            <ArrowRight size={19} />
          </a>
        </div>
      </div>

      {/* Fixed partner logos */}
      <div className="hero-partners">
        <div className="hero-partners-group">

          {/* Microsoft */}
          <div className="india-company microsoft-logo">
            <span className="microsoft-symbol">
              <i />
              <i />
              <i />
              <i />
            </span>
            <span>Microsoft</span>
          </div>

          {/* UKRLP */}
          <div className="india-company ukrlp-logo">
            <span>UKRLP</span>
            <span className="ukrlp-flag">🇬🇧</span>
          </div>

          {/* NVIDIA */}
          <div className="india-company nvidia-logo">
            <span className="nvidia-symbol">◉</span>
            <span>NVIDIA.</span>
          </div>

          {/* ICO */}
          <div className="india-company ico-logo">
            <strong>ico.</strong>
            <small>Information Commissioner's Office</small>
          </div>

        </div>
      </div>

    </section>
  );
}
