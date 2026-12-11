
import "./WhyChooseSection.css";

export default function WhyChooseSection() {
  return (
    <section className="why-choose-section">
      <div className="why-choose-container">

        {/* Main information card */}
        <article className="why-main-card">
          <div className="why-main-content">
            <span className="why-eyebrow">
              WHY LEARNERS CHOOSE NEXTLEAP
            </span>

            <h2>
              Build practical skills for your
              next step in technology.
            </h2>

            <p>
              <strong>Practical learning</strong> Work on projects that
              help you apply what you learn.{" "}
              <strong>Career guidance</strong> Ask about CV support,
              interview practice and portfolio feedback.
              <br />
              <strong>Flexible study</strong> Compare live and recorded
              formats before choosing.
            </p>
          </div>

          <div className="why-watermark">NextLeap</div>
        </article>

        {/* Right feature cards */}
        <div className="why-feature-column">

          <article className="why-feature-card flexible-card">
            <div className="why-feature-content">
              <h3>Flexible Online Learning</h3>
              <p>
                Explore live and recorded study options for your goals.
              </p>
            </div>

            <div className="flexible-artwork">
              <div className="flexible-orb" />
            </div>
          </article>

          <article className="why-feature-card mentor-card">
            <div className="mentor-content">
              <h3>Expert Mentors</h3>
              <div className="mentor-divider" />
            </div>

            <div className="mentor-artwork">
              <div className="mentor-orb" />
              <span>Practical</span>
            </div>
          </article>

        </div>
      </div>
    </section>
  );
}
