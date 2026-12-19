
import { useEffect, useRef, useState } from "react";
import "./BrowseSubjects.css";

const subjects = [
  {
    title: "Data Analytics",
    description: "Spreadsheets, SQL, BI tools and analytical thinking",
  },
  {
    title: "Data Science",
    description: "Python, statistics and machine learning",
  },
  {
    title: "Generative AI",
    description: "AI tools, language models and applications",
  },
  {
    title: "Cyber Security",
    description: "Security foundations and career pathways",
  },
  {
    title: "Practice e-books",
    description: "Self-paced exercises across data, AI and security",
  },
  {
    title: "Language learning",
    description: "English, French and German classes in Australia",
  },
  {
    title: "School learning",
    description: "Online English and Science tutoring for Australian students",
  },
  {
    title: "India school tuition",
    description: "Science and English support for Classes 1–10",
  },
];

export default function BrowseSubjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`blog-subjects ${visible ? "is-visible" : ""}`}
      ref={sectionRef}
    >
      <div className="blog-subjects-container">
        <div className="blog-subjects-heading">
          <span>BROWSE BY SUBJECT</span>
          <h2>Find a learning pathway</h2>
          <p>
            Explore current NextLeap resources in the areas you want to
            learn more about.
          </p>
        </div>

        <div className="blog-subjects-grid">
          {subjects.map((subject, index) => (
            <article
              className="blog-subject-card"
              key={subject.title}
              style={{ "--card-index": index } as React.CSSProperties}
            >
              <h3>{subject.title}</h3>
              <p>{subject.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
