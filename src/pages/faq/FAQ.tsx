
import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import { useRegion } from "../../context/RegionContext";
import Footer from "../home/components/Footer";
import "./FAQ.css";

const faqItems = [
  {
    question: "What programmes does NextLeap Educations offer?",
    answer:
      "NextLeap Educations offers career-focused programmes in Data Analytics, Data Science, Generative AI, and Cyber Security, designed to help learners build practical, job-ready skills.",
  },
  {
    question: "Who can enrol in these programmes?",
    answer:
      "Our programmes are suitable for students, graduates, career changers, and working professionals looking to gain practical technology skills.",
  },
  {
    question: "Do I need previous technical experience?",
    answer:
      "No. Many of our programmes are designed for beginners, while others are suitable for learners with existing technical knowledge who want to advance their careers.",
  },
  {
    question: "How do I choose the right programme?",
    answer:
      "Your ideal programme depends on your career goals, interests, and experience. Our advisors can help you compare pathways and choose the most suitable option.",
  },
  {
    question: "Are the programmes delivered online?",
    answer:
      "Courses are delivered online. Learning format, materials, mentor access and practice work vary by course; check the current course details before enrolling.",
  },
  {
    question: "How long does it take to complete a programme?",
    answer:
      "Programme duration varies depending on the course and learning schedule. Please visit the relevant programme page for detailed information.",
  },
  {
    question: "Will I work on real-world projects?",
    answer:
      "Practical work varies by course. Review the current course outline or ask the team what projects and portfolio guidance are included.",
  },
  {
    question: "What tools and technologies will I learn?",
    answer:
      "The tools and technologies depend on your chosen programme. Each programme page provides details about its curriculum, tools, and technologies.",
  },
  {
    question: "Will I receive mentor support throughout the programme?",
    answer:
      "Mentor access and feedback depend on the course format. Check the course details or ask the team about the support currently included.",
  },
  {
    question: "Do you provide career support?",
    answer:
      "Yes. Career support may include CV guidance, portfolio development, interview preparation, career mentoring, and employability resources.",
  },
  {
    question: "Can I study while working full-time?",
    answer:
      "Many learners balance their studies with work. The time commitment and flexibility depend on the programme, so review the course schedule before enrolling.",
  },
  {
    question: "Will I receive a certificate after completing the programme?",
    answer:
      "Certificate eligibility and completion requirements depend on the programme. Please check the relevant course details for certification information.",
  },
  {
    question: "Are the projects suitable for my professional portfolio?",
    answer:
      "Project work and portfolio guidance vary by programme. Check the course curriculum to understand the practical work and portfolio outcomes included.",
  },
  {
    question: "What career opportunities can these programmes lead to?",
    answer:
      "Career opportunities depend on the programme you choose, your previous experience, and the skills you develop. Visit the relevant programme page to explore potential career pathways.",
  },
  {
    question: "How do I know which career path is right for me?",
    answer:
      "Consider your interests, strengths, and long-term goals. You can also speak with an admissions advisor to understand the different learning pathways.",
  },
  {
    question: "Is coding required for every programme?",
    answer:
      "Coding requirements vary by programme. Some pathways involve more programming than others. Review the curriculum of your chosen programme for specific prerequisites.",
  },
  {
    question: "Are there assessments during the programme?",
    answer:
      "Assessment methods depend on the programme and may include assignments, exercises, practical tasks, or projects. Check the course outline for details.",
  },
  {
    question: "Can international learners join your programmes?",
    answer:
      "Please contact our admissions team to confirm programme availability, eligibility, and enrolment arrangements for your location.",
  },
  {
    question: "How do I apply for a programme?",
    answer:
      "Visit the relevant programme page and use the enrolment or enquiry option. Our team can guide you through the next steps.",
  },
  {
    question: "What makes NextLeap Educations different?",
    answer:
      "NextLeap focuses on career-oriented learning through industry-relevant programmes, practical learning opportunities, and career development support.",
  },
  {
    question: "Can I switch to a different programme after enrolling?",
    answer:
      "Programme changes depend on the enrolment terms and the stage of your course. Please contact the admissions team to discuss your options.",
  },
  {
    question: "Do you provide interview preparation?",
    answer:
      "Interview preparation may be included as part of career support, depending on the programme and the support package available.",
  },
  {
    question: "Will I have access to learning materials after live sessions?",
    answer:
      "Access to learning materials and session recordings depends on the programme format. Please confirm the access arrangements for your chosen course.",
  },
  {
    question: "How can I speak with an admissions advisor?",
    answer:
      "You can contact our team through the Contact Us page or use the Book Strategy Call option to discuss your learning goals and programme choices.",
  },
  {
    question: "What is included in a recorded course?",
    answer:
      "Recorded course inclusions vary by programme. Please review the course details for information about recorded lessons, resources, exercises, and other materials.",
  },
  {
    question: "Do recorded courses include live mentor sessions?",
    answer:
      "Live mentor sessions are not necessarily included in every recorded course. Please check the specific course details before enrolling.",
  },
  {
    question: "Can I study with a practice E-Book?",
    answer:
      "Yes. You can explore the available practice E-Books in our Resources section to support your learning and practice.",
  },
  {
    question: "How do I compare current prices?",
    answer:
      "Programme and E-Book prices may vary. Visit the relevant programme or E-Book page to view the latest listed price and available details.",
  },
  {
    question: "How can I decide between live and recorded study?",
    answer:
      "Consider your schedule, preferred learning style, and the level of interaction you need. Compare the course formats and included support before making your decision.",
  },
];

function FAQ() {
  const { region } = useRegion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <>
      <main className="faq-page">
        {/* Hero */}
        <section className="faq-hero">
          <div className="faq-hero-shape faq-shape-one" />
          <div className="faq-hero-shape faq-shape-two" />
          <div className="faq-hero-shape faq-shape-three" />

          <div className="faq-hero-content">
            <h1>FAQ</h1>

            <div className="faq-breadcrumb">
              <Link to={`/${region}`}>
                <Home size={17} fill="currentColor" />
                <span>Home</span>
              </Link>
              <ChevronRight size={16} />
              <span>FAQ</span>
            </div>
          </div>
        </section>

        {/* Questions and Answers */}
        <section className="faq-content">
          <div className="faq-container">
            <div className="faq-section-label">
              QUESTION &amp; ANSWER
            </div>

            <h2>Questions and answers</h2>

            <div className="faq-list">
              {faqItems.map((item, index) => {
                const isOpen = openIndex === index;

                return (
                  <div
                    className={`faq-item ${isOpen ? "faq-item-open" : ""}`}
                    key={item.question}
                  >
                    <button
                      className="faq-question"
                      onClick={() => toggleFAQ(index)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                    >
                      <span>{item.question}</span>

                      <span className="faq-icon">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    <div
                      id={`faq-answer-${index}`}
                      className={`faq-answer ${isOpen ? "faq-answer-visible" : ""}`}
                      aria-hidden={!isOpen}
                    >
                      <p>{item.answer}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default FAQ;
