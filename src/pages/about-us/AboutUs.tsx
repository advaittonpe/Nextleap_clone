
import "./AboutUs.css";
import HiringPartners from "./components/HiringPartners";
import MissionVision from "./components/MissionVision";
import WhyChooseUs from "./components/WhyChooseUs";
import FAQSection from "./components/FAQSection";
import Footer from "../../pages/home/components/Footer";
export default function AboutUs() {
  return (
    <main className="about-page">

      {/* ABOUT US BANNER */}
      <section className="about-banner">
        <div className="about-banner-content">
          <h1>
            Empowering Future Careers Through Practical
            <br />
            Learning
          </h1>

          <div className="about-breadcrumb">
            <a href="/uk">⌂ Home</a>
            <span>/</span>
            <span>About Us</span>
          </div>
        </div>
      </section>

      {/* ABOUT NEXTLEAP INTRODUCTION */}
      <section className="about-intro">
        <div className="about-intro-container">

          <div className="about-intro-left">
            <h2>
              Helping Learners
              <br />
              Build Careers
              <br />
              <span>with Confidence</span>
            </h2>

            <div className="about-intro-details">
              <div className="about-intro-text">
                <h3>
                  Bridging the gap between education and
                  employment through practical, career-focused
                  learning.
                </h3>

                <p>
                  NextLeap Educations was founded with one goal:
                  to help learners develop the practical skills
                  employers are looking for. We recognised that
                  while many individuals had qualifications,
                  they often lacked the real-world experience
                  needed to confidently pursue opportunities in
                  today's technology sector.
                </p>

                <p>
                  That's why we created flexible online programmes
                  that combine hands-on learning, expert mentorship,
                  and personalised career support. Our approach
                  empowers learners to build confidence, strengthen
                  their technical skills, and prepare for successful
                  careers in Data Analytics, Data Science,
                  Generative AI, and Cyber Security.
                </p>
              </div>

              <div className="about-drives">
                <img
                  src="/images/about-drives.webp"
                  alt="Technology professional"
                />

                <div>
                  <h3>What Drives Us</h3>
                  <ul>
                    <li>Career-Focused Learning</li>
                    <li>Hands-On Practical Experience</li>
                    <li>Expert Mentorship & Career Support</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="about-intro-image">
            <img
              src="/images/about-main.webp"
              alt="NextLeap technology learning"
            />
          </div>

        </div>
      </section>
        <HiringPartners />
        <MissionVision />
        <WhyChooseUs />
        <FAQSection />
        <Footer />
    </main>
  );
}
