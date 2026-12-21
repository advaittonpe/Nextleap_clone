
import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import "./ProgrammesSection.css";

interface Programme {
  id: number;
  title: string;
  category: string;
  theme: string;
  image: string;
  link: string;
}

const programmes: Programme[] = [
  {
    id: 1,
    category: "Live Programme · Project-based learning",
    title: "Data Analytics Programme: Excel, SQL, Power BI and Python",
    theme: "analytics",
    image: "/images/programme-analytics.webp",
    link: "/uk/data-analytics",
  },
  {
    id: 2,
    category: "Live Programme · Project-based learning",
    title: "Data Science Programme: Python, Statistics and Machine Learning",
    theme: "datascience",
    image: "/images/programme-data-science.webp",
    link: "/uk/data-science",
  },
  {
    id: 3,
    category: "Live Programme · Project-based learning",
    title: "Data Analytics with Generative AI Programme",
    theme: "genai",
    image: "/images/programme-genai.webp",
    link: "/uk/generative-ai",
  },
  {
    id: 4,
    category: "Live Programme · Project-based learning",
    title: "Agentic AI Programme: Build and Deploy AI Agents",
    theme: "agentic",
    image: "/images/programme-agentic.webp",
    link: "/uk/agentic-ai",
  },
  {
    id: 5,
    category: "Live Programme · Project-based learning",
    title: "Cyber Security Programme",
    theme: "cyber",
    image: "/images/programme-cyber.webp",
    link: "/uk/cyber-security",
  },
  {
    id: 6,
    category: "Live Programme · Project-based learning",
    title: "Investment Banking Programme",
    theme: "banking",
    image: "/images/programme-banking.webp",
    link: "/uk/investment-banking",
  },
  {
    id: 7,
    category: "Live Programme · Project-based learning",
    title: "Supply Chain and Logistics Programme",
    theme: "supply",
    image: "/images/programme-supply.webp",
    link: "/uk/supply-chain-logistics",
  },
];

function ProgrammeRow({
  programme,
}: {
  programme: Programme;
}) {
  return (
    <article className="programme-row">
      <div className={`programme-image programme-${programme.theme}`}>
        <img
          src={programme.image}
          alt={programme.title}
          loading="lazy"
        />
      </div>

      <div className="programme-details">
        <div className="programme-category">
          {programme.category}
        </div>

        <a
          href={programme.link}
          className="programme-title-link"
        >
          <h3>{programme.title}</h3>
        </a>

        <div className="programme-divider" />

        <a
          href={programme.link}
          className="programme-explore-link"
        >
          EXPLORE MORE
          <ArrowRight size={17} />
        </a>
      </div>
    </article>
  );
}

export default function ProgrammesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const rows = section.querySelectorAll(".programme-row");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("programme-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
      }
    );

    rows.forEach((row) => observer.observe(row));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="programmes-section"
      id="programmes"
      ref={sectionRef}
    >
      <div className="programmes-container">
        <header className="programmes-heading">
          <span className="programmes-eyebrow">
            EXPLORE OUR PROGRAMMES
          </span>

          <h2>
            Data Analytics, Data Science, Generative
            <br className="desktop-break" />
            AI and Cyber Security Courses
          </h2>

          <p>
            Explore four skill programmes in live mentor-led and
            recorded formats. Compare the subject and learning
            format that fit your goals.
          </p>
        </header>

        <div className="programmes-list">
          {programmes.map((programme) => (
            <ProgrammeRow
              key={programme.id}
              programme={programme}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
