
import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import "./WhyChooseUs.css";

const reasons = [
  {
    title: "Industry-Led Training & Practical Learning",
    description:
      "Learn from experienced professionals while building real-world skills through hands-on projects, practical exercises, and industry-inspired scenarios.",
  },
  {
    title: "Career Support Every Step of the Way",
    description:
      "Benefit from CV guidance, LinkedIn optimisation, interview preparation, career coaching, and personalised support designed to help you achieve your goals.",
  },
  {
    title: "Flexible Learning for Future Careers",
    description:
      "Study online from anywhere with a flexible schedule while gaining in-demand skills in Data Analytics, Data Science, Generative AI, and Cyber Security.",
  },
];

export default function WhyChooseUs() {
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
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`why-choose ${visible ? "is-visible" : ""}`}
    >
      <div className="why-choose-container">
        <div className="why-choose-robot">
          <div className="" />
          <img
            src="/images/about-robot.webp"
            alt="NextLeap AI robot"
          />
        </div>

        <div className="why-choose-content">
          <span className="why-choose-label">
            WHAT MAKES US DIFFERENT
          </span>

          <h2>
            Why Learners Choose
            <br />
            NextLeap Educations
          </h2>

          <div className="why-choose-list">
            {reasons.map((reason) => (
              <div className="why-choose-item" key={reason.title}>
                <div className="why-choose-check">
                  <Check size={19} strokeWidth={2.5} />
                </div>

                <div>
                  <h3>{reason.title}</h3>
                  <p>{reason.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
