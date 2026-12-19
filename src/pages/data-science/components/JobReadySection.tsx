
import "./JobReadySection.css";

const features = [
  "Beginner-Friendly Curriculum",
  "Live & Self-Paced Learning",
  "Real Industry Projects",
  "Expert Mentorship",
  "Career Guidance",
  "Industry-Recognised Certification",
];

export default function JobReadySection() {
  return (
    <section className="ds-job-ready">
      <div className="ds-job-ready-container">

        {/* LEFT CONTENT */}

        <div className="ds-job-ready-left">
          <h3>
            Build the technical expertise and practical experience needed
            to become a future-ready Data Scientist.
          </h3>

          <p>
            Our AI & Data Science Course equips you with the technical and
            analytical skills needed to solve real business problems using
            data. Through hands-on learning, industry projects, machine
            learning applications, and expert mentorship, you'll gain the
            confidence to build intelligent solutions and launch a
            successful career in data science.
          </p>

          <div className="ds-job-ready-features">
            {features.map((feature, index) => (
              <div className="ds-job-ready-feature" key={index}>
                <span className="ds-feature-icon">◆</span>
                <span>{feature}</span>
              </div>
            ))}
          </div>

          <a href="#curriculum" className="ds-job-ready-button">
            Download Curriculum <span>→</span>
          </a>
        </div>

        {/* RIGHT CONTENT */}

        <div className="ds-job-ready-right">
          <h2>Become a Future-Ready Data Scientist</h2>

          <div className="ds-job-ready-cards">

            {/* CARD ONE */}

            <article className="ds-job-ready-card ds-card-blue">
              <div className="ds-card-orb ds-orb-teal">
                <span />
              </div>

              <h3>Hands-On AI & Machine Learning</h3>

              <p>
                Learn by building real-world machine learning models,
                analysing complex datasets, and solving business
                challenges through practical, project-based learning.
              </p>
            </article>

            {/* CARD TWO */}

            <article className="ds-job-ready-card ds-card-peach">
              <div className="ds-card-orb ds-orb-orange">
                <span />
              </div>

              <h3>Career-Focused Learning</h3>

              <p>
                Prepare for high-demand data science roles with expert
                mentorship, portfolio development, CV optimisation,
                interview preparation, and dedicated career support.
              </p>
            </article>

          </div>
        </div>

      </div>
    </section>
  );
}
