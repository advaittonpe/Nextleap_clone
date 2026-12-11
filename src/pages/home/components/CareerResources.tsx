
import { useState } from "react";
import {
  BookOpen,
  FileText,
  UserRound,
  Newspaper,
  ArrowRight,
  ArrowDown,
  Sparkles,
} from "lucide-react";

import "./CareerResources.css";

interface Resource {
  title: string;
  description: string;
  action: string;
  points: string[];
  icon: typeof BookOpen;
  href: string;
}

const resources: Resource[] = [
  {
    title: "Career Guides",
    description:
      "Access practical career guides covering technology roles, learning pathways, and industry trends to help you make informed career decisions.",
    action: "EXPLORE RESOURCES",
    points: [
      "Career Roadmaps",
      "Technology Trends",
      "Learning Pathways",
    ],
    icon: BookOpen,
    href: "/resources/career-guides",
  },
  {
    title: "CV Templates",
    description:
      "Download professionally designed CV templates and learn how to present your skills effectively for today's competitive job market.",
    action: "DOWNLOAD TEMPLATES",
    points: [
      "ATS-Friendly Formats",
      "Professional Layouts",
      "CV Writing Tips",
    ],
    icon: FileText,
    href: "/resources/cv-templates",
  },
  {
    title: "Interview Tips",
    description:
      "Prepare with practical interview advice, common technical questions, and strategies to help you perform with confidence.",
    action: "VIEW INTERVIEW TIPS",
    points: [
      "Mock Interview Advice",
      "Technical Questions",
      "Confidence Building",
    ],
    icon: UserRound,
    href: "/resources/interview-tips",
  },
  {
    title: "Industry Blogs & Insights",
    description:
      "Stay informed with expert articles covering AI, Data Analytics, Data Science, Cyber Security, career advice, and emerging technologies.",
    action: "READ LATEST ARTICLES",
    points: [
      "Tech Career Insights",
      "Industry News",
      "Professional Development",
    ],
    icon: Newspaper,
    href: "/resources/blogs",
  },
];

export default function CareerResources() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const toggleResource = (index: number) => {
    setActiveIndex((current) =>
      current === index ? -1 : index
    );
  };

  return (
    <section className="career-resources-section">
      <div className="career-resources-container">

        <header className="career-resources-heading">
          <span>CAREER RESOURCES</span>
          <h2>
            Free Resources to Support Your Career
            <br className="career-title-break" />
            Journey
          </h2>
        </header>

        <div className="career-accordion">

          {resources.map((resource, index) => {
            const isActive = activeIndex === index;
            const Icon = resource.icon;

            return (
              <article
                key={resource.title}
                className={`career-accordion-item ${
                  isActive ? "active" : ""
                }`}
              >

                <button
                  type="button"
                  className="career-accordion-trigger"
                  onClick={() => toggleResource(index)}
                  aria-expanded={isActive}
                  aria-controls={`career-panel-${index}`}
                >

                  <span className="career-resource-icon">
                    <Icon size={27} strokeWidth={2.5} />
                  </span>

                  <span className="career-resource-title">
                    {resource.title}
                  </span>

                  <span className="career-resource-toggle">
                    {isActive ? (
                      <ArrowDown size={17} />
                    ) : (
                      <ArrowRight size={18} />
                    )}
                  </span>

                </button>

                <div
                  id={`career-panel-${index}`}
                  className={`career-accordion-panel ${
                    isActive ? "expanded" : ""
                  }`}
                  aria-hidden={!isActive}
                  inert={!isActive}
                >
                  <div className="career-panel-inner">

                    <div className="career-panel-description">
                      <p>{resource.description}</p>

                      <a
                        href={resource.href}
                        className="career-resource-link"
                      >
                        {resource.action}
                        <ArrowRight size={17} />
                      </a>
                    </div>

                    <ul className="career-resource-list">
                      {resource.points.map((point) => (
                        <li key={point}>
                          <Sparkles size={12} fill="currentColor" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                  </div>
                </div>

              </article>
            );
          })}

        </div>
      </div>
    </section>
  );
}
