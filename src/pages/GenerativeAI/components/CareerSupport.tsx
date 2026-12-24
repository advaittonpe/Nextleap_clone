
import { useEffect, useRef, useState } from "react";
import {
  GraduationCap,
  Sparkles,
  Pencil,
} from "lucide-react";
import "./CareerSupport.css";
import { getContactPath } from "../../../utils/contactPath";

const careerPaths = [
  "Generative AI Specialist",
  "Prompt Engineer",
  "AI Consultant",
  "AI Automation Specialist",
  "AI Content Strategist",
  "AI Product Associate",
];

const salaryLevels = [
  "Entry Level: £60,000 – £80,000",
  "Mid Level: £90,000 – £125,000",
  "Senior Level: £140,000+",
];

export default function CareerSupport() {
  const sectionRef = useRef<HTMLElement>(null);
  const [salary, setSalary] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;

    const duration = 1300;
    const startTime = performance.now();
    let animationFrame: number;

    const animate = (currentTime: number) => {
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      );

      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setSalary(Math.round(140 * easedProgress));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [hasAnimated]);

  return (
    <section className="ga-career-section" ref={sectionRef}>
      <div className="ga-career-container">
        <div className="ga-career-heading">
          <span className="ga-career-eyebrow">CAREER SUCCESS</span>
          <h2>
            Expert Mentorship &amp; AI Career Support
            <br />
            Every Step of the Way
          </h2>
        </div>

        <div className="ga-career-grid">
          {/* Mentorship */}
          <article className="ga-career-mentor-card">
            <h3>
              Learn from experienced AI professionals and prepare
              for a successful career in Generative AI.
            </h3>

            <div className="ga-career-divider" />

            <div className="ga-career-feature">
              <div className="ga-career-feature-icon">
                <GraduationCap size={25} />
              </div>

              <div>
                <h4>Expert AI Mentorship</h4>
                <p>
                  Learn directly from experienced AI professionals
                  through live mentoring sessions, one-to-one guidance,
                  assignment reviews, prompt optimisation support,
                  and personalised feedback.
                </p>
              </div>
            </div>

            <div className="ga-career-feature">
              <div className="ga-career-feature-icon">
                <Pencil size={24} />
              </div>

              <div>
                <h4>Career Preparation</h4>
                <p>
                  Build an AI-focused portfolio, optimise your CV and
                  LinkedIn profile, prepare for interviews, and receive
                  career coaching to confidently pursue emerging AI
                  opportunities.
                </p>
              </div>
            </div>
          </article>

          {/* Career opportunities */}
          <article className="ga-career-info-card ga-career-path-card">
            <div className="ga-career-card-icon">
              <div className="ga-career-planet">
                <span />
              </div>
              <span className="ga-career-planet-star">✦</span>
            </div>

            <h3>
              Career Opportunities After Completing the Programme
            </h3>

            <ul className="ga-career-list">
              {careerPaths.map((path) => (
                <li key={path}>
                  <Sparkles size={15} />
                  <span>{path}</span>
                </li>
              ))}
            </ul>

            <a href={getContactPath()} className="ga-career-link">
              EXPLORE CAREER PATHS <span>ⓘ</span>
            </a>
          </article>

          {/* Salary */}
          <article className="ga-career-info-card ga-career-salary-card">
            <div className="ga-career-card-icon ga-career-orb">
              <img
                src="/images/ai-career-sphere.webp"
                alt="AI career sphere"
              />
            </div>

            <h3>Data Scientist Salaries in the UK</h3>

            <ul className="ga-career-list">
              {salaryLevels.map((level) => (
                <li key={level}>
                  <Sparkles size={15} />
                  <span>{level}</span>
                </li>
              ))}
            </ul>

            <p className="ga-career-salary-note">
              Salary ranges vary depending on experience, location,
              employer, and industry sector.
            </p>

            <div className="ga-career-salary-bottom">
              <span className="ga-career-amount">
                £{salary}K+
              </span>
              <strong>Senior Career Potential</strong>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
