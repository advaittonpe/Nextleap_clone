
import {
  UserPlus,
  BookOpen,
  Code2,
  BriefcaseBusiness,
  MessagesSquare,
  Rocket,
  Folder,
  Wrench,
  UserRound,
  Lightbulb,
  Users,
  ChartNoAxesCombined,
} from "lucide-react";

import Testimonials from "../data-science/components/Testimonials";
import WhatsAppReviews from "../data-analytics/components/WhatsAppReviews";
import Footer from "../home/components/Footer";

import "./SuccessStories.css";

const journeySteps = [
  {
    number: "1",
    title: "Enrol",
    description:
      "Choose a course and ask the team to confirm its current schedule and terms.",
    icon: UserPlus,
  },
  {
    number: "2",
    title: "Learn",
    description:
      "Study online through the format described for your selected course.",
    icon: BookOpen,
  },
  {
    number: "3",
    title: "Build",
    description:
      "Review the current course outline to see what practice work is included.",
    icon: Code2,
  },
  {
    number: "4",
    title: "Portfolio",
    description:
      "Ask whether the course includes portfolio guidance or feedback.",
    icon: BriefcaseBusiness,
  },
  {
    number: "5",
    title: "Prepare",
    description:
      "Ask the team what career guidance is currently available for the course.",
    icon: MessagesSquare,
  },
  {
    number: "6",
    title: "Progress",
    description:
      "Choose a next step that fits your experience and learning goals.",
    icon: Rocket,
  },
];

const learnerOutcomes = [
  {
    title: "Portfolio Development",
    description:
      "Practical project work varies by course. Review the current outline for the projects and activities included.",
    icon: Folder,
  },
  {
    title: "Industry Tools",
    description:
      "Tools and software vary by course. Ask for the current syllabus before enrolling.",
    icon: Wrench,
  },
  {
    title: "Professional Confidence",
    description:
      "Presentation, interview and portfolio guidance depends on the course. Confirm which support is currently available.",
    icon: UserRound,
  },
  {
    title: "Practical Problem Solving",
    description:
      "Check the current course outline for practice tasks, assessments and other learning activities.",
    icon: Lightbulb,
  },
  {
    title: "Mentor Guidance",
    description:
      "Mentor access and feedback vary by course and learning format. Ask the team what is included.",
    icon: Users,
  },
  {
    title: "Career Readiness",
    description:
      "Career support varies by course. Contact the team to discuss options that fit your goals.",
    icon: ChartNoAxesCombined,
  },
];

function SuccessStories() {
  return (
    <main className="success-page">
      {/* Hero */}
      <section className="success-hero">
        <div className="success-hero-content">
          <h1>Learner Success Stories</h1>

          <div className="success-breadcrumb">
            <a href="/uk">⌂ Home</a>
            <span>/</span>
            <span>Success Stories</span>
          </div>
        </div>
      </section>

      {/* Existing testimonials */}
      <section className="success-testimonials">
        <Testimonials />
      </section>

      {/* Existing WhatsApp reviews */}
      <section className="success-whatsapp">
        <WhatsAppReviews />
      </section>

      {/* Learning Journey */}
      <section className="success-journey">
        <div className="success-section-heading">
          <span className="success-eyebrow">LEARNING JOURNEY</span>
          <h2>Every Success Story Starts with a Single Step</h2>
          <p>
            Course content, learning formats and support vary. Review the
            current course details and ask the team about the options available
            for your goals.
          </p>
        </div>

        <div className="success-journey-grid">
          {journeySteps.map((step) => {
            const Icon = step.icon;

            return (
              <article className="success-journey-card" key={step.number}>
                <div className="success-journey-icon">
                  <Icon size={34} strokeWidth={2.5} />
                  <span className="success-step-number">{step.number}</span>
                </div>

                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Learner Outcomes */}
      <section className="success-outcomes">
        <div className="success-section-heading">
          <span className="success-eyebrow">LEARNER OUTCOMES</span>
          <h2>What Learners Gain Throughout Their Journey</h2>
          <p>
            The topics, practice work and support available depend on the
            course. Ask the team to confirm details before choosing.
          </p>
        </div>

        <div className="success-outcomes-grid">
          {learnerOutcomes.map((outcome) => {
            const Icon = outcome.icon;

            return (
              <article className="success-outcome-card" key={outcome.title}>
                <div className="success-outcome-icon">
                  <Icon size={30} strokeWidth={2.5} />
                </div>

                <h3>{outcome.title}</h3>
                <p>{outcome.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Shared footer */}
      <Footer />
    </main>
  );
}

export default SuccessStories;
