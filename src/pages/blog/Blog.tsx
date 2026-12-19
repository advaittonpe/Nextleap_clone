
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Blog.css";
import FeaturedBlog from "./components/FeaturedBlog";
import LatestArticles from "./components/LatestArticles";
import BrowseSubjects from "./components/BrowseSubjects";
import Footer from "../../pages/home/components/Footer";


export default function Blog() {
  const [search, setSearch] = useState("");

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Blog search functionality can be connected when the blog cards are added.
  };

  return (
    <main className="blog-page">
      <section className="blog-hero">
        <div className="blog-hero-container">

          {/* Breadcrumb */}
          <div className="blog-breadcrumb">
            <Link to="/uk">Home</Link>
            <span>/</span>
            <span>Blog</span>
          </div>

          {/* Hero Content */}
          <div className="blog-hero-content">
            <span className="blog-hero-label">
              CAREER TIPS · TECHNOLOGY · LEARNING
            </span>

            <h1>The NextLeap Blog</h1>

            <p>
              Practical guides on data, AI, cyber security, careers,
              school learning and languages.
            </p>

            {/* Search */}
            <form className="blog-search" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Search published guides"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search published guides"
              />

              <button type="submit">Search</button>
            </form>
          </div>

        </div>
      </section>
      <FeaturedBlog />
      <LatestArticles />
      <BrowseSubjects />
      <Footer />
    </main>
  );
}
