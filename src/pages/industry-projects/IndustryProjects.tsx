
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useRegion } from "../../context/RegionContext";
import Footer from "../home/components/Footer";
import "./IndustryProjects.css";

const projects = [
  {
    category: "Data Analytics",
    level: "Beginner",
    title: "Interactive Sales Performance Dashboard",
    description:
      "Analyse sales data and build an interactive dashboard to identify trends, performance gaps, and business opportunities.",
    image: "/images/project-sales-dashboard.webp",
  },
  {
    category: "Business Intelligence",
    level: "Intermediate",
    title: "Customer Behaviour Analytics Dashboard",
    description:
      "Explore customer behaviour, discover purchasing patterns, and present actionable insights through visual reports.",
    image: "/images/project-customer-behaviour.webp",
  },
  {
    category: "Data Science",
    level: "Advanced",
    title: "Customer Churn Prediction Model",
    description:
      "Use machine learning techniques to identify customers who may leave and predict churn using historical data.",
    image: "/images/project-churn-prediction.webp",
  },
  {
    category: "Data Analytics",
    level: "Intermediate",
    title: "Business Performance Analysis",
    description:
      "Transform business data into meaningful reports and visualisations that support better decision-making.",
    image: "/images/project-business-performance.webp",
  },
  {
    category: "Data Science",
    level: "Advanced",
    title: "Predictive Business Intelligence",
    description:
      "Develop predictive models to uncover patterns, forecast outcomes, and support business planning.",
    image: "/images/project-predictive-intelligence.webp",
  },
  {
    category: "Generative AI",
    level: "Advanced",
    title: "AI-Powered Document Assistant",
    description:
      "Build an intelligent assistant that uses AI to understand documents and provide relevant information.",
    image: "/images/project-ai-assistant.webp",
  },
];

const journey = [
  {
    number: "01",
    title: "Understand the Challenge",
    description:
      "Begin with a real business problem and understand the objectives, stakeholders, and expected outcomes.",
  },
  {
    number: "02",
    title: "Work with Real Data",
    description:
      "Explore datasets, identify patterns, and prepare information using professional tools and industry workflows.",
  },
  {
    number: "03",
    title: "Build Your Solution",
    description:
      "Develop dashboards, AI applications, predictive models, or security solutions based on project requirements.",
  },
  {
    number: "04",
    title: "Receive Expert Feedback",
    description:
      "Improve your work through mentor reviews, practical guidance, and best-practice recommendations.",
  },
  {
    number: "05",
    title: "Present Your Project",
    description:
      "Showcase your solution, explain your approach, and demonstrate the impact of your work.",
  },
  {
    number: "06",
    title: "Build Your Portfolio",
    description:
      "Graduate with practical projects that help demonstrate your capabilities during interviews and career opportunities.",
  },
];

const faqs = [
  {
    question: "Are these projects based on real business scenarios?",
    answer:
      "Yes. Our projects are inspired by practical business challenges, helping you apply your skills in realistic workplace scenarios.",
  },
  {
    question: "Can I include these projects in my portfolio?",
    answer:
      "Absolutely. Your completed projects can help demonstrate your practical experience during interviews and job applications.",
  },
  {
    question: "Which tools will I use throughout the projects?",
    answer:
      "The tools depend on your chosen project. You may work with technologies such as Python, SQL, Excel, Power BI, machine learning frameworks, and AI development tools.",
  },
  {
    question: "Will I receive mentor feedback during the projects?",
    answer:
      "Yes. You will receive guidance and feedback to help you improve your approach, solve problems, and strengthen your final project.",
  },
  {
    question: "Are the projects completed individually or as a team?",
    answer:
      "Project formats may vary depending on the programme. You may work independently or collaborate with others on selected activities.",
  },
];

function AnimatedCounter({
  target,
  suffix = "",
}: {
  target: number;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = counterRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;

    const duration = 1800;
    const startTime = performance.now();

    let animationFrame: number;

    const updateCount = (currentTime: number) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 4);

      setCount(Math.floor(easedProgress * target));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(updateCount);
      } else {
        setCount(target);
      }
    };

    animationFrame = requestAnimationFrame(updateCount);

    return () => cancelAnimationFrame(animationFrame);
  }, [started, target]);

  return (
    <div className="industry-counter" ref={counterRef}>
      <strong>
        {count}
        {suffix}
      </strong>
    </div>
  );
}

export default function IndustryProjects() {
  const { region, config } = useRegion();
  const [activeFaq, setActiveFaq] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "Data Analytics",
    "Data Science",
    "Generative AI",
    "Cyber Security",
  ];

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <main className="industry-page">
      {/* HERO */}
      <section className="industry-hero">
        <div className="industry-hero-overlay" />

        <div className="industry-hero-content">
          <span className="industry-hero-eyebrow">
            LEARN BY BUILDING
          </span>

          <h1>
            Build Industry Projects That Showcase Your Skills
          </h1>

          <p>
            Gain practical experience by working on real-world projects
            inspired by today's technology industry. Build a professional
            portfolio across Data Analytics, Data Science, Generative AI,
            and Cyber Security while applying your skills to realistic
            business scenarios.
          </p>

          <div className="industry-hero-filters">
            <span>Projects:</span>
            {categories.slice(1).map((category) => (
              <button
                key={category}
                onClick={() => {
                  setActiveCategory(category);
                  document
                    .getElementById("industry-project-list")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="industry-hero-orb industry-orb-one" />
        <div className="industry-hero-orb industry-orb-two" />
        <div className="industry-hero-orb industry-orb-three" />
      </section>

      {/* PROJECT BASED LEARNING */}
      <section className="industry-intro">
        <div className="industry-intro-heading">
          <span className="industry-label">
            PROJECT-BASED LEARNING
          </span>
          <h2>
            Work on Projects That Reflect Real Business Challenges
          </h2>
        </div>

        <div className="industry-intro-content">
          <div className="industry-intro-image">
            <img
              src="/images/industry-project-learning.webp"
              alt="Professional working on a business analytics project"
            />
          </div>

          <div className="industry-intro-text">
            <p>
              Our industry projects are designed to bridge the gap between
              learning and employment. You'll apply technical concepts to
              practical business scenarios, helping you gain hands-on
              experience while building confidence with industry-standard
              tools and technologies.
            </p>

            <p>
              <strong>
                From analysing business datasets and creating interactive
                dashboards to developing AI-powered applications and
                strengthening cyber security practices, every project is
                focused on solving realistic challenges.
              </strong>{" "}
              By the end of your programme, you'll have a portfolio that
              showcases your practical skills to employers.
            </p>

            <a href="#industry-contact" className="industry-primary-button">
              Talk to an Advisor <span>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* PROJECT HIGHLIGHTS */}
      <section className="industry-highlights">
        <div className="industry-highlights-stats">
          <div className="industry-highlight-stat">
            <AnimatedCounter target={100} suffix="%" />
            <h3>Hands-On Project Experience</h3>
          </div>

          <div className="industry-highlight-stat">
            <AnimatedCounter target={4} />
            <h3>Technology Pathways Covered</h3>
          </div>
        </div>

        <div className="industry-highlights-features">
          <article>
            <h3>Real-World Business Scenarios</h3>
            <p>
              Solve practical industry challenges using professional
              tools, datasets, and workflows inspired by real business
              environments.
            </p>
          </article>

          <article>
            <h3>Portfolio-Ready Project Outcomes</h3>
            <p>
              Complete projects that demonstrate your technical
              capabilities and strengthen your portfolio for future job
              applications and interviews.
            </p>
          </article>
        </div>
      </section>

      {/* PROJECT CARDS */}
      <section className="industry-projects" id="industry-project-list">
        <div className="industry-section-heading">
          <span className="industry-label">INDUSTRY PROJECTS</span>
          <h2>Explore Real-World Projects You'll Build</h2>
          <p>
            Apply your knowledge, solve practical problems, and create
            projects that demonstrate your skills.
          </p>
        </div>

        <div className="industry-category-filter">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category ? "active" : ""
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="industry-project-grid">
          {filteredProjects.map((project) => (
            <article className="industry-project-card" key={project.title}>
              <div className="industry-project-image">
                <img src={project.image} alt={project.title} loading="lazy" />
              </div>

              <div className="industry-project-meta">
                <span>{project.category}</span>
                <small>{project.level}</small>
              </div>

              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* PROJECT JOURNEY */}
      <section className="industry-journey">
        <div className="industry-section-heading">
          <span className="industry-label">PROJECT JOURNEY</span>
          <h2>From Learning to Building Real-World Solutions</h2>
        </div>

        <div className="industry-journey-grid">
          {journey.map((step) => (
            <article className="industry-journey-card" key={step.number}>
              <span className="industry-journey-number">
                {step.number}
              </span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT / CONSULTATION */}
      <section className="industry-contact" id="industry-contact">
        <div className="industry-contact-info">
          <h2>
            For assistance, please contact our support team.
          </h2>

          <div className="industry-contact-item">
            <span className="industry-contact-icon">☎</span>
            <div>
              <h3>Contact Number</h3>
              <a href={`tel:${config.phone}`}>
                {config.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="industry-contact-item">
            <span className="industry-contact-icon">⌖</span>
            <div>
              <h3>Our Location</h3>
              <p>{config.officeLines.join(" ")}</p>
            </div>
          </div>

          <div className="industry-contact-item">
            <span className="industry-contact-icon">✉</span>
            <div>
              <h3>Official Email</h3>
              <a href={`mailto:${config.email}`}>
                {config.email}
              </a>
            </div>
          </div>
        </div>

        <div className="industry-contact-form">
          <span className="industry-label">FREE CONSULTATION</span>
          <h2>Let's Discuss Your Learning Goals</h2>
          <p>
            Fill out the form to get a personalised price quote and
            programme solution from our global team of experts.
          </p>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              alert("Please connect this form to your enquiry service.");
            }}
          >
            <div className="industry-form-grid">
              <input type="text" placeholder="Name" required />
              <select defaultValue="" required>
                <option value="" disabled>
                  Select course
                </option>
                <option>Data Analytics</option>
                <option>Data Science</option>
                <option>Generative AI</option>
                <option>Cyber Security</option>
              </select>

              <input type="email" placeholder="Email*" required />
              <input type="tel" placeholder="Your Phone Number" />
            </div>

            <textarea
              placeholder="Tell Us About Your Concern *"
              required
              rows={4}
            />

            <button type="submit" className="industry-primary-button">
              Get in Touch <span>→</span>
            </button>
          </form>
        </div>
      </section>

      {/* FAQ */}
      <section className="industry-faq">
        <div className="industry-faq-inner">
          <div className="industry-faq-intro">
            <span className="industry-label">
              FREQUENTLY ASKED QUESTIONS
            </span>

            <h2>
              Everything You Need to Know About Our Industry Projects
            </h2>

            <a href="#industry-contact" className="industry-dark-button">
              Speak to an Advisor <span>→</span>
            </a>
          </div>

          <div className="industry-faq-list">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;

              return (
                <article
                  className={`industry-faq-item ${isOpen ? "active" : ""}`}
                  key={faq.question}
                >
                  <button
                    className="industry-faq-question"
                    onClick={() => setActiveFaq(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <span className="industry-faq-icon">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="industry-faq-answer">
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
