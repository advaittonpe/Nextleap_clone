import {
  FaLinkedinIn,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaTwitter,
} from "react-icons/fa";

import "./Footer.css";

const programs = [
  "Data Analytics",
  "Data Science",
  "Generative AI",
  "Agentic AI",
  "Cyber Security",
  "Investment Banking",
  "Supply Chain Logistics",
  "Master's Programs",
  "Corporate Training",
];

const careerServices = [
  "Placement Support",
  "Internship Program",
  "Book Strategy Call",
  "Success Stories",
];

const company = [
  "About Us",
  "Accreditations",
  "Careers",
  "Contact",
];

const resources = [
  "Blog & Learning Guides",
  "Classes 1–10 tuition · India",
  "E-books",
  "Career Guides",
  "Webinars / Bootcamps",
  "FAQs",
  "Community",
];

const policies = [
  "Certificate Verification",
  "Privacy Policy",
  "Terms & Conditions",
  "Refund Policy",
];

const socialLinks = [
  {
    name: "LinkedIn",
    Icon: FaLinkedinIn,
    url: "https://www.linkedin.com/",
  },
  {
    name: "Instagram",
    Icon: FaInstagram,
    url: "https://www.instagram.com/",
  },
  {
    name: "Facebook",
    Icon: FaFacebookF,
    url: "https://www.facebook.com/",
  },
  {
    name: "YouTube",
    Icon: FaYoutube,
    url: "https://www.youtube.com/",
  },
  {
    name: "Twitter",
    Icon: FaTwitter,
    url: "https://twitter.com/",
  },
];
function FooterLinks({
  title,
  links,
}: {
  title: string;
  links: string[];
}) {
  return (
    <div className="footer-column">
      <h3>{title}</h3>

      <ul>
        {links.map((link) => (
          <li key={link}>
            <a
              href={
                link === "Contact"
                  ? "#contact"
                  : link === "FAQs"
                    ? "#faq"
                    : "#"
              }
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer">

      <div className="footer-background-glow" />

      <div className="footer-content">

        {/* MAIN FOOTER GRID */}

        <div className="footer-main-grid">

          {/* BRAND AND CONTACT */}

          <div className="footer-brand-column">

            <a href="#home" className="footer-logo">
              NEXT<span>LEAP</span>
            </a>

            <p className="footer-description">
              NextLeap Education is a global career acceleration
              platform helping learners build successful careers
              in Data Analytics, Data Science, Generative AI and
              Cyber Security through industry-focused programs.
            </p>

            <div className="footer-contact-block">

              <span>Our Office</span>

              <strong>
                Office 1848
                <br />
                92 Castle Street
                <br />
                Belfast
                <br />
                Northern Ireland
                <br />
                BT1 1HE, United Kingdom
              </strong>

            </div>

            <div className="footer-contact-block">

              <span>Email</span>

              <a href="mailto:support@nextleapeducation.com">
                support@nextleapeducation.com
              </a>

            </div>

            <div className="footer-contact-block">

              <span>Phone</span>

              <a href="tel:+447441924582">
                +44 74419 24582
              </a>

            </div>

          </div>

          {/* PROGRAMS */}

          <div className="footer-program-column">

            <FooterLinks
              title="Programs"
              links={programs}
            />

            <FooterLinks
              title="Company"
              links={company}
            />

          </div>

          {/* CAREER AND POLICIES */}

          <div className="footer-career-column">

            <FooterLinks
              title="Career Services"
              links={careerServices}
            />

            <FooterLinks
              title="Support & Policies"
              links={policies}
            />

          </div>

          {/* RESOURCES */}

          <div className="footer-resources-column">

            <FooterLinks
              title="Resources"
              links={resources}
            />

          </div>

        </div>

        {/* SOCIAL MEDIA */}

        <div className="footer-social-row">

          <h3>Stay Connected</h3>

          <div className="footer-social-icons">

            {socialLinks.map(({ name, Icon, url }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
              >
                <Icon size={20} strokeWidth={2} />
              </a>
            ))}

            <a
              href="https://www.pinterest.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pinterest"
              className="footer-social-text"
            >
              P
            </a>

            <a
              href="https://medium.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Medium"
              className="footer-social-text"
            >
              M
            </a>

            <a
              href="https://www.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google"
              className="footer-social-text"
            >
              G
            </a>

          </div>

        </div>

        {/* COPYRIGHT */}

        <div className="footer-bottom">

          <p>
            © 2026 NextLeap Educations. All Rights Reserved to
            <strong> NextLeap Recruitment.</strong>
          </p>

          <div className="footer-legal-links">
            <a href="#">Privacy Policy</a>
            <span>|</span>
            <a href="#">Terms</a>
            <span>|</span>
            <a href="#contact">Contact</a>
          </div>

        </div>

      </div>

      {/* DECORATIVE DIGITAL GLOBE */}

      <div className="footer-digital-globe" aria-hidden="true">
        <div className="footer-globe-core" />
        <div className="footer-globe-ring ring-one" />
        <div className="footer-globe-ring ring-two" />
        <div className="footer-globe-ring ring-three" />
      </div>

    </footer>
  );
}

