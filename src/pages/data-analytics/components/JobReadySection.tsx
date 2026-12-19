
import "./JobReadySection.css";

export default function JobReadySection() {
  return (
    <section className="da-next-section">
      <div className="da-next-content">
        <div className="da-next-left">
          <h3>
            Build the practical skills, confidence, and experience needed to
            become a job-ready Data Analyst.
          </h3>

          <p>
            Our Online Data Analytics Course is designed for beginners and
            professionals who want to develop industry-relevant analytical
            skills. Through hands-on learning, real-world business projects,
            and expert mentorship, you'll learn how to collect, analyse,
            visualise, and communicate data to solve business challenges
            and make informed decisions.
          </p>

          <div className="da-benefits">
            <span>Beginner-Friendly Curriculum</span>
            <span>Live & Self-Paced Learning</span>
            <span>Real-World Industry Projects</span>
            <span>Expert Mentorship</span>
            <span>Career Support</span>
            <span>Industry-Recognised Certification</span>
          </div>

          <a href="#curriculum" className="da-curriculum-button">
            Download Curriculum <span>→</span>
          </a>
        </div>

        <div className="da-next-right">
          <h2>Become a Job-Ready Data Analyst</h2>

          <div className="da-feature-cards">
            <div className="da-feature-card da-card-blue">
              <div className="da-feature-icon">🌐</div>
              <h3>Practical Learning Experience</h3>
              <p>
                Apply your knowledge through hands-on projects, case studies,
                and business scenarios that mirror real workplace challenges.
              </p>
            </div>

            <div className="da-feature-card da-card-peach">
              <div className="da-feature-icon">🌐</div>
              <h3>Career-Focused Training</h3>
              <p>
                Strengthen your employability with personalised career
                guidance, CV support, interview preparation, and portfolio
                development.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
