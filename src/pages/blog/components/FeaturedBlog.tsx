
import { useParams } from "react-router-dom";
import "./FeaturedBlog.css";

export default function FeaturedBlog() {
  const { region = "uk" } = useParams<{ region: string }>();

  return (
    <section className="blog-featured">
      <div className="blog-featured-container">

        {/* Featured Article Content */}
        <div className="blog-featured-content">
          <span className="blog-featured-label">
            FEATURED · DATA ANALYTICS
          </span>

          <h2>
            How to Become a Data Analyst
            With No Experience
          </h2>

          <p className="blog-featured-description">
            A practical guide to the skills to learn first, building a
            portfolio, and preparing for entry-level applications.
          </p>

          <p className="blog-featured-meta">
            12 min read <span>·</span> NextLeap Education
          </p>

          <a
            href={`/${region}/how-to-become-a-data-analyst`}
            className="blog-featured-button"
          >
            Read the guide <span>→</span>
          </a>
        </div>

        {/* Featured Article Graphic */}
        <div className="blog-featured-image">
          <div className="blog-graphic">
            <div className="blog-graphic-circle blog-circle-one"></div>
            <div className="blog-graphic-circle blog-circle-two"></div>

            <div className="blog-graphic-text">
              <span>DATA</span>
              <span className="blog-graphic-insight">
                <span className="blog-graphic-arrow">⟶</span>
                INSIGHT
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
