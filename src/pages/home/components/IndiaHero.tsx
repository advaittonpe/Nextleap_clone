
import "./IndiaHero.css";

const companyLogos = [1, 2];

export default function IndiaHero() {
  return (
    <section className="india-hero">
      <div className="india-hero-content">

        {/* Brand label */}
        <div className="india-hero-brand">
          NextLeap Education
        </div>

        {/* Main heading */}
        <h1 className="india-hero-title">
          Online Tuition for Class 1–10
        </h1>

        {/* Gradient heading banner */}
        <div className="india-hero-banner">
          <span>Plus Languages &amp; Skill</span>
          <span>Programmes</span>
        </div>

        {/* Description */}
        <p className="india-hero-description">
          Learn English and Science online with tuition for Class 1–10,
          alongside language classes and technology skill programmes.
          Ask about current groups, course options and schedules.
        </p>

        {/* CTA buttons */}
        <div className="india-hero-buttons">
          <a
            href="#programmes"
            className="india-hero-btn india-hero-btn-light"
          >
            Explore Learning <span>→</span>
          </a>

          <a
            href="/in/contact-us"
            className="india-hero-btn india-hero-btn-primary"
          >
            Book a Free Call <span>→</span>
          </a>
        </div>
      </div>

      {/* Sliding company logos */}
      <div className="india-partner-slider">
        <div className="india-partner-track">
          {companyLogos.map((copy) => (
            <div
              className="india-partner-group"
              key={copy}
              aria-hidden={copy === 2}
            >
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
          ))}
        </div>
      </div>

      {/* Microsoft partner badge */}
     
    </section>
  );
}
