
import { useState } from "react";
import Footer from "../home/components/Footer";
import "./Accreditations.css";
import { getContactPath } from "../../utils/contactPath";

const accreditations = [
  {
    id: "nvidia",
    type: "nvidia",
    title: "Inception Program",
    description:
      "Selected into NVIDIA's global program for AI innovators connecting us to cutting-edge GPU technology, tools, and expertise.",
    details: [
      { label: "PROGRAM", value: "NVIDIA Inception" },
      { label: "FOCUS", value: "AI Education" },
    ],
  },
  {
    id: "microsoft",
    type: "microsoft",
    title: "AI Cloud Partner",
    description:
      "Certified through Microsoft's AI Cloud Partner Program, reflecting our capability to deliver AI-powered solutions on Azure.",
    details: [
      { label: "PARTNER ID", value: "7127181" },
      { label: "PARTNER ID", value: "7127182" },
    ],
  },
  {
    id: "ukrlp",
    type: "ukrlp",
    title: "UKRLP Registered",
    description:
      "Officially listed on the UK Register of Learning Providers, confirming our recognition as a legitimate education and training provider.",
    details: [
      { label: "UK PROVIDER NO.", value: "10101745" },
      { label: "REGISTER", value: "UKRLP" },
    ],
  },
  {
    id: "ico",
    type: "ico",
    title: "ICO Registered",
    description:
      "Registered with the UK Information Commissioner's Office, reflecting our compliance with data protection law.",
    details: [
      { label: "REGISTRATION NO.", value: "CSN2150246" },
      { label: "REGISTER", value: "ICO" },
    ],
  },
];

const benefits = [
  {
    icon: "▮",
    title: "Industry-Relevant Learning",
    description:
      "Study a curriculum aligned with current industry practices and employer expectations to develop practical, job-ready skills.",
  },
  {
    icon: "⌘",
    title: "Leading Technologies",
    description:
      "Gain hands-on experience with recognised technologies and tools used across modern businesses and technology teams.",
  },
  {
    icon: "✹",
    title: "Recognised Credentials",
    description:
      "Learn through programmes supported by recognised standards and partnerships that enhance confidence in your professional development.",
  },
  {
    icon: "▣",
    title: "Career-Focused Support",
    description:
      "Benefit from practical projects, mentoring, and employability support designed to help you prepare for technology careers.",
  },
];

const faqs = [
  {
    question: "Why are accreditations important?",
    answer:
      "Accreditations demonstrate our commitment to recognised educational standards, high-quality learning, and industry-aligned programmes. They help learners choose a trusted education provider with confidence.",
  },
  {
    question: "How do industry partnerships benefit students?",
    answer:
      "Our partnerships help keep our curriculum practical and relevant by reflecting current technologies, industry trends, and employer expectations. This gives learners valuable exposure to real-world skills and career-focused learning.",
  },
  {
    question: "Are your programmes designed for today's employers?",
    answer:
      "Yes. Our programmes focus on practical skills, industry-relevant technologies, hands-on projects, and career readiness to help learners build the knowledge and confidence employers value across a range of industries.",
  },
];

function AccreditationArtwork({ type }: { type: string }) {
  if (type === "nvidia") {
    return (
      <div className="accred-artwork nvidia-artwork">
        <div className="nvidia-top">
          <strong className="art-nextleap">NEXT<span>X</span>LEAP</strong>
          <span className="art-divider" />
          <strong className="nvidia-mark">◉ NVIDIA</strong>
          <span className="inception-mark">Inception<br />Program</span>
        </div>
        <div className="nvidia-copy">
          <p>NextLeap Educations Limited</p>
          <p>Collaborated with</p>
          <h3><span>NVIDIA</span> Inception Program</h3>
        </div>
        <div className="art-icons">
          <span>♧</span><span>↗</span><span>♧</span><span>♧</span>
        </div>
        <div className="art-caption">
          <span>Advancing<br />AI Education</span>
          <span>Empowering<br />Future Careers</span>
          <span>Stronger Industry<br />Collaborations</span>
          <span>Driving Innovation<br />Together</span>
        </div>
      </div>
    );
  }

  if (type === "microsoft") {
    return (
      <div className="accred-artwork microsoft-artwork">
        <div className="microsoft-top">
          <strong className="art-nextleap">NEXT<span>X</span>LEAP</strong>
          <div className="microsoft-brand">
            <span className="microsoft-window">
              <i /><i /><i /><i />
            </span>
            <span>Microsoft<small>AI Cloud Partner Program</small></span>
          </div>
        </div>
        <div className="microsoft-handshake">♧</div>
        <p className="microsoft-small">Nextleap Educations Limited<br />is a</p>
        <h3>Microsoft AI Cloud Partner</h3>
        <div className="microsoft-info">
          <span>▦ <small>ORGANIZATION<br /><b>Nextleap Educations<br />Limited</b></small></span>
          <span>▣ <small>MICROSOFT PARTNER ID(S)<br /><b>7127181<br />7127182</b></small></span>
        </div>
        <div className="microsoft-bottom">
          AI-Powered Solutions　 |　 Driving Innovation　 |　 Empowering Education
        </div>
      </div>
    );
  }

  if (type === "ukrlp") {
    return (
      <div className="accred-artwork ukrlp-artwork">
        <div className="ukrlp-logo">
          <strong>UKRLP</strong>
          <span>UK Register<br />of Learning Providers</span>
        </div>
        <span className="ukrlp-divider" />
        <div className="ukrlp-flag">🇬🇧</div>
        <div className="ukrlp-provider">UK Provider No.<br /><b>10101745</b></div>
      </div>
    );
  }

  return (
    <div className="accred-artwork ico-artwork">
      <strong>ico.</strong>
      <span>Information Commissioner's Office</span>
    </div>
  );
}

export default function Accreditations() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  return (
    <>
      <main className="accred-page">
        {/* Accreditation introduction and cards */}
        <section className="accred-recognition">
          <div className="accred-intro">
            <span className="accred-eyebrow">
              <i /> INDUSTRY RECOGNITION
            </span>
            <h1>
              Backed by <span className="nvidia-text">NVIDIA</span> &{" "}
              <span className="microsoft-text">Microsoft</span>
            </h1>
            <p>
              NextLeap Education is a recognized partner in two of the
              world's leading AI ecosystems, and a registered, compliant
              education provider in the UK building credibility our
              students and collaborators can trust.
            </p>
          </div>

          <div className="accred-grid">
            {accreditations.map((item) => (
              <article className="accred-card" key={item.id}>
                <div className={`accred-image ${item.type}-image`}>
                  <AccreditationArtwork type={item.type} />
                </div>

                <div className="accred-card-content">
                  <div className="accred-card-heading">
                    <h2>{item.title}</h2>
                    <span className={`verified-badge ${item.type}-badge`}>
                      ✓ &nbsp;Verified
                    </span>
                  </div>

                  <p className="accred-description">{item.description}</p>

                  <div className="accred-details">
                    {item.details.map((detail, index) => (
                      <div key={`${item.id}-${index}`}>
                        <span>{detail.label}</span>
                        <strong>{detail.value}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Student benefits */}
        <section className="accred-benefits">
          <div className="accred-benefits-heading">
            <span className="accred-section-label">STUDENT BENEFITS</span>
            <h2>How Our Partnerships Benefit Students</h2>
            <p>
              Every accreditation and industry partnership strengthens your
              learning experience. From recognised technologies to practical
              projects and career-focused support, our programmes are designed
              to help you build the skills employers value and prepare for
              long-term success.
            </p>
          </div>

          <div className="accred-benefits-grid">
            {benefits.map((benefit, index) => (
              <article className="accred-benefit-card" key={benefit.title}>
                <span className="accred-benefit-icon">{benefit.icon}</span>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Frequently asked questions */}
        <section className="accred-faq">
          <div className="accred-faq-inner">
            <div className="accred-faq-left">
              <span className="accred-section-label">
                FREQUENTLY ASKED QUESTIONS
              </span>
              <h2>
                Answers to Your Questions About Our Accreditations &
                Partnerships
              </h2>
              <a href={getContactPath()} className="accred-advisor-button">
                Speak to an Advisor <span>→</span>
              </a>
            </div>

            <div className="accred-faq-list">
              {faqs.map((faq, index) => {
                const isOpen = activeFaq === index;

                return (
                  <article
                    className={`accred-faq-item ${isOpen ? "active" : ""}`}
                    key={faq.question}
                  >
                    <button
                      className="accred-faq-question"
                      onClick={() =>
                        setActiveFaq(isOpen ? null : index)
                      }
                      aria-expanded={isOpen}
                    >
                      <span>{faq.question}</span>
                      <span className="accred-faq-toggle">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="accred-faq-answer">
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </article>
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
