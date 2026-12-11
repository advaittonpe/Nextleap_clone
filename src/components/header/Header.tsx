
import { useState } from "react";
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  MessageCircle,
  CalendarDays,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

import { FaLinkedin } from "react-icons/fa";
import AnnouncementBar from "./AnnouncementBar";
import "./Header.css";

const menus = [
  {
    label: "SKILL PROGRAMMES",
    groups: [
      {
        title: "Live Mentor-Led Courses",
        links: [
          ["Data Analytics", "/uk/data-analytics"],
          ["Data Science", "/uk/data-science"],
          ["Generative AI", "/uk/generative-ai"],
          ["Agentic AI", "/uk/agentic-ai"],
          ["Cyber Security", "/uk/cyber-security"],
          ["Investment Banking", "/uk/investment-banking"],
          ["Supply Chain & Logistics", "/uk/supply-chain-logistics"],
        ],
      },
    ],
  },
  {
    label: "WHY NEXTLEAP",
    groups: [
      {
        title: "Your Career Journey",
        links: [
          ["Accreditations", "/uk/accreditations"],
          ["Career Paths", "/uk/career-paths"],
          ["Industry Projects", "/uk/industry-projects"],
          ["Placement Support", "/uk/placement-support"],
          ["Success Stories", "/uk/success-stories"],
        ],
      },
    ],
  },
  {
    label: "RESOURCES",
    groups: [
      {
        title: "Explore Resources",
        links: [
          ["E-Books", "/uk/ebooks"],
          ["Career Guides", "/uk/career-guides"],
          ["FAQs", "/uk/faq"],
          ["Blog", "/uk/blog"],
        ],
      },
    ],
  },
];

export default function Header() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [countryOpen, setCountryOpen] = useState(false);

  const closeMenus = () => {
    setActiveMenu(null);
    setMobileOpen(false);
    setCountryOpen(false);
  };

  return (
    <header className="site-header">
      <AnnouncementBar />

      <div className="utility-bar">
        <div className="utility-container">
          <div className="utility-left">
            <a href="/uk/verify-certificate" className="verify-link">
              <ShieldCheck size={17} />
              Verify Certificate
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="linkedin-button"
            >
              <FaLinkedin size={16} />
              Subscribe on LinkedIn
            </a>
          </div>

          <div className="utility-right">
            <a href="/uk/contact-us" className="strategy-button">
              <CalendarDays size={16} />
              Book Strategy Call
            </a>

            <a
              href="https://wa.me/447441924582"
              target="_blank"
              rel="noopener noreferrer"
              className="utility-action"
            >
              <MessageCircle size={16} />
              WhatsApp
            </a>

            <a href="tel:+447441924582" className="utility-action">
              <Phone size={16} />
              Call Now
            </a>
          </div>
        </div>
      </div>

      <div className="main-navigation">
        <div className="navigation-container">
          <a href="/uk" className="brand-logo" onClick={closeMenus}>
            <span className="logo-text">
              NE<span className="logo-accent">X</span>TLEAP
            </span>
          </a>

          <div className="country-wrapper">
            <button
              className="country-button"
              onClick={() => setCountryOpen(!countryOpen)}
              aria-expanded={countryOpen}
            >
              <span className="uk-flag">🇬🇧</span>
              UK
              <ChevronDown size={13} />
            </button>

            {countryOpen && (
              <div className="country-dropdown">
                <a href="/uk" onClick={closeMenus}>🇬🇧 United Kingdom</a>
                <a href="/in" onClick={closeMenus}>🇮🇳 India</a>
                <a href="/us" onClick={closeMenus}>🇺🇸 United States</a>
                <a href="/au" onClick={closeMenus}>🇦🇺 Australia</a>
              </div>
            )}
          </div>

          <button
            className="mobile-menu-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

          <nav className={`navigation-menu ${mobileOpen ? "mobile-open" : ""}`}>
            {menus.map((menu) => (
              <div
                className="navigation-item"
                key={menu.label}
                onMouseEnter={() => {
                  if (window.innerWidth > 1050) {
                    setActiveMenu(menu.label);
                  }
                }}
                onMouseLeave={() => {
                  if (window.innerWidth > 1050) {
                    setActiveMenu(null);
                  }
                }}
              >
                <button
                  className={`navigation-trigger ${
                    activeMenu === menu.label ? "active" : ""
                  }`}
                  onClick={() =>
                    setActiveMenu(
                      activeMenu === menu.label ? null : menu.label
                    )
                  }
                  aria-expanded={activeMenu === menu.label}
                >
                  {menu.label}
                  <ChevronDown size={13} />
                </button>

                {activeMenu === menu.label && (
                  <div className="navigation-dropdown">
                    {menu.groups.map((group) => (
                      <div className="dropdown-group" key={group.title}>
                        <h4>{group.title}</h4>

                        {group.links.map(([label, url]) => (
                          <a href={url} key={label} onClick={closeMenus}>
                            {label}
                          </a>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <a href="/uk/blog" className="navigation-simple-link" onClick={closeMenus}>
              BLOG
            </a>

            <a href="/uk/about-us" className="navigation-simple-link" onClick={closeMenus}>
              ABOUT US
            </a>

            <a href="/uk/contact-us" className="navigation-simple-link" onClick={closeMenus}>
              CONTACT US
            </a>

            <a
              href="/uk/contact-us"
              className="navigation-enrol-button"
              onClick={closeMenus}
            >
              ENROL NOW
              <ArrowRight size={18} />
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
