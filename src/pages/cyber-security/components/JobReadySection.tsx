
import "./JobReadySection.css";

const benefits = [
  "Beginner-Friendly Curriculum",
  "Live & Self-Paced Learning",
  "Hands-on Cyber Labs & Projects",
  "Expert Mentorship",
  "Career Support",
  "Industry-Recognised Certification",
];

const features = [
  {
    title: "Practical Cyber Security Training",
    description:
      "Develop real-world cyber security skills through interactive labs, ethical hacking exercises, vulnerability assessments, and security scenarios inspired by modern organisations.",
    image: "/images/ai-learning-sphere.webp",
    theme: "blue",
  },
  {
    title: "Career-Focused Learning",
    description:
      "Prepare for high-demand cyber security careers with personalised mentoring, CV and LinkedIn optimisation, interview preparation, and practical portfolio development.",
    image: "/images/ai-career-sphere.webp",
    theme: "peach",
  },
];

export default function JobReadySection() {
  return (
    <section className="cyber-overview">
      <div className="cyber-overview-container">

        {/* Left content */}
        <div className="cyber-overview-left">
          <h3 className="cyber-overview-intro">
            Build the practical skills, confidence, and experience needed
            to become a job-ready Cyber Security professional.
          </h3>

          <p className="cyber-overview-description">
            Our Cyber Security Training programme combines practical
            learning, industry-standard tools, and real-world security
            scenarios to help you develop the skills employers demand.
            Whether you're starting your career or looking to upskill,
            you'll gain the confidence to identify cyber threats,
            protect digital systems, and respond to modern security
            challenges.
          </p>

          <div className="cyber-overview-benefits">
            {benefits.map((benefit) => (
              <div className="cyber-overview-benefit" key={benefit}>
                <span className="cyber-overview-bullet" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>

          <a href="#curriculum" className="cyber-overview-button">
            Download Curriculum <span>→</span>
          </a>
        </div>

        {/* Right content */}
        <div className="cyber-overview-right">
          <h2>Build a Career in Cyber Security</h2>

          <div className="cyber-overview-cards">
            {features.map((feature) => (
              <article
                className={`cyber-overview-card ${feature.theme}`}
                key={feature.title}
              >
                <div className="cyber-overview-sphere">
                  <img src={feature.image} alt="" />
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
