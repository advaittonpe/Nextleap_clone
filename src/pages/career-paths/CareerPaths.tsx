
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useRegion } from "../../context/RegionContext";
import Footer from "../home/components/Footer";
import "./CareerPaths.css";
import { getContactPath } from "../../utils/contactPath";

const opportunities = [
  {
    title: "Data Science & AI",
    description:
      "Build predictive models, work with machine learning, and apply artificial intelligence to solve real-world business challenges.",
    skills: ["Data Scientist", "ML Engineer", "Python", "AI", "Machine Learning"],
  },
  {
    title: "Cyber Security",
    description:
      "Protect organisations from cyber threats by developing practical skills in network security, ethical hacking, and risk management.",
    skills: ["SOC Analyst", "Security Analyst", "Ethical Hacking", "Networking", "Cyber Defence"],
  },
];

const careers = [
  {
    title: "Data Analyst",
    description: "Analyse business data and build dashboards using SQL, Excel, Power BI, and Python.",
    image: "/images/data-analyst.webp",
    shape: "small",
  },
  {
    title: "Data Scientist",
    description: "Develop predictive models and uncover insights using machine learning and AI.",
    image: "/images/data-scientist.webp",
    shape: "large",
  },
  {
    title: "Cyber Security Analyst",
    description: "Protect organisations by identifying threats, monitoring systems, and improving security.",
    image: "/images/cyber-security.webp",
    shape: "small",
  },
  {
    title: "Generative AI Specialist",
    description: "Create AI-powered applications using LLMs, prompt engineering, and automation tools.",
    image: "/images/generative-ai.webp",
    shape: "large",
  },
  {
    title: "Business Intelligence Analyst",
    description: "Design interactive dashboards and transform data into strategic business insights.",
    image: "/images/business-intelligence.webp",
    shape: "small",
  },
  {
    title: "Machine Learning Engineer",
    description: "Build, train, and deploy intelligent machine learning applications.",
    image: "/images/machine-learning.webp",
    shape: "large",
  },
  {
    title: "AI Consultant",
    description: "Help organisations adopt AI technologies to improve efficiency and innovation.",
    image: "/images/ai-consultant.webp",
    shape: "small",
  },
  {
    title: "Cloud & Data Engineer",
    description: "Build scalable cloud infrastructure and data solutions that power modern applications.",
    image: "/images/cloud-data.webp",
    shape: "large",
  },
];

const faqs = [
  {
    question: "Which technology career path is right for me?",
    answer:
      "The right career path depends on your interests, background, and long-term goals. Whether you're interested in Data Analytics, Data Science, Generative AI, or Cyber Security, our advisors can help you choose a programme that aligns with your aspirations.",
  },
  {
    question: "Do I need previous experience to start a technology career?",
    answer:
      "No. Our programmes are designed to support learners at different stages. You can build your knowledge step by step through structured learning, practical projects, and expert guidance.",
  },
  {
    question: "How does NextLeap Educations support my career journey?",
    answer:
      "We support your career journey through practical projects, industry-relevant learning, expert mentoring, and career-focused guidance to help you prepare for opportunities in technology.",
  },
];

// Animated counter component
function AnimatedCounter({
  target,
  suffix = "",
  duration = 2000,
}: {
  target: number;
  suffix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let animationFrame = 0;
    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (startTime === null) {
        startTime = timestamp;
      }

      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Smooth ease-out effect
      const easedProgress = 1 - Math.pow(1 - progress, 4);

      setCount(Math.floor(easedProgress * target));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [target, duration]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function CareerPaths() {
  const { region } = useRegion();
  const [activeFaq, setActiveFaq] = useState<number>(0);

  return (
    <main className="career-page">
      {/* HERO */}
      <section className="career-hero">
        <div className="career-hero-content">
          <h1>Career Paths</h1>
          <div className="career-breadcrumb">
            <Link to={`/${region}`}>⌂ Home</Link>
            <span>/</span>
            <span>Career Paths</span>
          </div>
        </div>
      </section>

      {/* CAREER OPPORTUNITIES */}
      <section className="career-opportunities">
        <div className="career-opportunities-main">
          <div className="career-section-label">CAREER OPPORTUNITIES</div>
          <h2>Explore High-Demand Technology Career Paths</h2>

          <div className="career-opportunity-grid">
            {opportunities.map((item) => (
              <article className="career-opportunity-card" key={item.title}>
                <div className="career-wordmark">
                  NEXT<span>LEAP</span>
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <div className="career-tags">
                  {item.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="career-stats">
          <div className="career-stat-card">
            <strong>
              <AnimatedCounter target={100} suffix="%" />
            </strong>
            <p>
              Career-focused programmes designed around practical learning,
              industry skills, and professional development.
            </p>
          </div>

          <div className="career-stat-card career-stat-blue">
            <strong>
              <AnimatedCounter target={24} suffix="/7" />
            </strong>
            <p>
              Access learning resources, expert mentors, and career support
              whenever you need guidance on your journey.
            </p>
          </div>
        </aside>
      </section>

      {/* CAREER ROLES */}
      <section className="career-roles">
        <div className="career-roles-heading">
          <div className="career-section-label">CAREER ROLES</div>
          <h2>Explore Popular Technology Careers</h2>
        </div>

        <div className="career-roles-grid">
          {careers.map((career, index) => (
            <article
              className={`career-role-card career-role-${index + 1} ${career.shape}`}
              key={career.title}
            >
              <div className="career-role-image">
                <img src={career.image} alt={career.title} loading="lazy" />
              </div>
              <h3>{career.title}</h3>
              <p>{career.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="career-faq">
        <div className="career-faq-inner">
          <div className="career-faq-intro">
            <div className="career-section-label">
              FREQUENTLY ASKED QUESTIONS
            </div>

            <h2>Explore Your Technology Career with Confidence</h2>

            <a className="career-strategy-button" href={getContactPath()}>
              Book a Strategy Call <span>→</span>
            </a>
          </div>

          <div className="career-faq-list">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;

              return (
                <article
                  className={`career-faq-item ${isOpen ? "active" : ""}`}
                  key={faq.question}
                >
                  <button
                    className="career-faq-question"
                    onClick={() => setActiveFaq(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <span className="career-faq-icon">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="career-faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
