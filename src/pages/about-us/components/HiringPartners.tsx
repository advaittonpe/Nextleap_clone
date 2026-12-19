
import { useEffect, useRef, useState } from "react";
import "./HiringPartners.css";

const companies = [
  { name: "Microsoft", domain: "microsoft.com" },
  { name: "IBM", domain: "ibm.com" },
  { name: "Amazon", domain: "amazon.com" },
  { name: "Adobe", domain: "adobe.com" },
  { name: "Google", domain: "google.com" },
  { name: "Apple", domain: "apple.com" },
  { name: "Oracle", domain: "oracle.com" },
  { name: "Salesforce", domain: "salesforce.com" },
  { name: "NVIDIA", domain: "nvidia.com" },
  { name: "Snowflake", domain: "snowflake.com" },
  { name: "Databricks", domain: "databricks.com" },
  { name: "OpenAI", domain: "openai.com" },
  { name: "ServiceNow", domain: "servicenow.com" },
  { name: "Deloitte", domain: "deloitte.com" },
  { name: "KPMG", domain: "kpmg.com" },
  { name: "McKinsey & Company", domain: "mckinsey.com" },
  { name: "Accenture", domain: "accenture.com" },
  { name: "PwC", domain: "pwc.com" },
  { name: "EY", domain: "ey.com" },
  { name: "Boston Consulting Group", domain: "bcg.com" },
  { name: "Bain & Company", domain: "bain.com" },
  { name: "Cognizant", domain: "cognizant.com" },
  { name: "JPMorgan Chase", domain: "jpmorganchase.com" },
  { name: "Bank of America", domain: "bankofamerica.com" },
  { name: "Citi", domain: "citi.com" },
  { name: "HSBC", domain: "hsbc.com" },
];

export default function HiringPartners() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);

  const scrollNext = () => {
    const track = trackRef.current;
    if (!track) return;

    if (
      track.scrollLeft + track.clientWidth >=
      track.scrollWidth - 10
    ) {
      track.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      track.scrollBy({ left: 234, behavior: "smooth" });
    }
  };

  const scrollPrevious = () => {
    const track = trackRef.current;
    if (!track) return;

    if (track.scrollLeft <= 10) {
      track.scrollTo({
        left: track.scrollWidth,
        behavior: "smooth",
      });
    } else {
      track.scrollBy({ left: -234, behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (!playing) return;

    const interval = window.setInterval(scrollNext, 2200);
    return () => window.clearInterval(interval);
  }, [playing]);

  return (
    <section className="about-partners">
      <div className="about-partners-container">
        <div className="about-partners-heading">
          <span>CAREER OPPORTUNITIES</span>
          <h2>Our Hiring Partners</h2>
          <p>
            A selection of leading organisations across industries,
            with many more employers to explore.
          </p>
        </div>

        <div className="about-partners-controls">
          <button onClick={scrollPrevious} aria-label="Previous companies">
            ‹
          </button>

          <button
            className="about-partners-play"
            onClick={() => setPlaying((prev) => !prev)}
          >
            {playing ? "Pause" : "Play"}
          </button>

          <button onClick={scrollNext} aria-label="Next companies">
            ›
          </button>
        </div>

        <div className="about-partners-window" ref={trackRef}>
          <div className="about-partners-track">
            {companies.map((company) => (
              <div className="about-partner-card" key={company.name}>
                <img
                  src={`https://www.google.com/s2/favicons?domain=${company.domain}&sz=128`}
                  alt={`${company.name} logo`}
                />

                <strong>{company.name}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
