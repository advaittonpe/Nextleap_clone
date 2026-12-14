
import { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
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

type CourseLink = [string, string];

interface SkillMenuItem {
  label: string;
  submenu?: CourseLink[];
}

interface NavigationMenu {
  label: string;
  type: "skill" | "standard";
  heading?: string;
  items?: SkillMenuItem[];
  groups?: {
    title: string;
    links: CourseLink[];
  }[];
}

const courses: CourseLink[] = [
  ["Data Analytics", "/uk/data-analytics"],
  ["Data Science", "/uk/data-science"],
  ["Generative AI", "/uk/generative-ai"],
  ["Agentic AI", "/uk/agentic-ai"],
  ["Cyber Security", "/uk/cyber-security"],
  ["Investment Banking", "/uk/investment-banking"],
  ["Supply Chain & Logistics", "/uk/supply-chain-logistics"],
];

const menus: NavigationMenu[] = [
  {
    label: "SKILL PROGRAMMES",
    type: "skill",
    heading: "COURSE FORMATS",
    items: [
      {
        label: "Live Mentor-Led Courses",
        submenu: courses,
      },
      {
        label: "Recorded Courses",
        submenu: courses,
      },
      {
        label: "Compare Learning Formats",
      },
      {
        label: "Master's Programmes",
      },
      {
        label: "Corporate Training",
      },
    ],
  },
{
  label: "WHY NEXTLEAP",
  type: "standard",
  groups: [
    {
      title: "",
      links: [
        ["Accreditations", "/uk/accreditations"],
        ["Career Paths", "/uk/career-paths"],
        ["Industry Projects", "/uk/industry-projects"],
        ["Career Support", "/uk/placement-support"],
      ],
    },
  ],
},
  {
    label: "RESOURCES",
    type: "standard",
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
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [countryOpen, setCountryOpen] = useState(false);

  const isDesktop = () => window.innerWidth > 1050;

  const closeMenus = () => {
    setActiveMenu(null);
    setActiveSubmenu(null);
    setMobileOpen(false);
    setCountryOpen(false);
  };

  const toggleMenu = (label: string) => {
    setActiveMenu((current) => {
      if (current === label) {
        setActiveSubmenu(null);
        return null;
      }

      setActiveSubmenu(null);
      return label;
    });
  };

  const toggleSubmenu = (label: string) => {
    setActiveSubmenu((current) =>
      current === label ? null : label
    );
  };

  return (
    <header className="site-header">
      <AnnouncementBar />

      {/* UTILITY BAR */}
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

      {/* MAIN NAVIGATION */}
      <div className="main-navigation">
        <div className="navigation-container">
          {/* LOGO */}
          <a
            href="/uk"
            className="brand-logo"
            onClick={closeMenus}
          >
            <span className="logo-text">
              NE<span className="logo-accent">X</span>TLEAP
            </span>
          </a>

          {/* COUNTRY SELECTOR */}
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
                <a href="/uk" onClick={closeMenus}>
                  🇬🇧 United Kingdom
                </a>
                <a href="/in" onClick={closeMenus}>
                  🇮🇳 India
                </a>
                <a href="/us" onClick={closeMenus}>
                  🇺🇸 United States
                </a>
                <a href="/au" onClick={closeMenus}>
                  🇦🇺 Australia
                </a>
              </div>
            )}
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="mobile-menu-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

          {/* NAVIGATION LINKS */}
          <nav
            className={`navigation-menu ${
              mobileOpen ? "mobile-open" : ""
            }`}
          >
            {menus.map((menu) => (
              <div
                className={`navigation-item ${
                  menu.type === "skill" ? "skill-navigation-item" : ""
                }`}
                key={menu.label}
                onMouseEnter={() => {
                  if (isDesktop()) {
                    setActiveMenu(menu.label);
                  }
                }}
                onMouseLeave={() => {
                  if (isDesktop()) {
                    setActiveMenu(null);
                    setActiveSubmenu(null);
                  }
                }}
              >
                <button
                  className={`navigation-trigger ${
                    activeMenu === menu.label ? "active" : ""
                  }`}
                  onClick={() => toggleMenu(menu.label)}
                  aria-expanded={activeMenu === menu.label}
                >
                  {menu.label}
                  <ChevronDown size={13} />
                </button>

                {activeMenu === menu.label && (
                  <div
                    className={`navigation-dropdown ${
                    menu.type === "skill"
                      ? "skill-navigation-dropdown"
                      : menu.label === "WHY NEXTLEAP"
                      ? "why-nextleap-dropdown"
                      : ""
                  }`}
                  >
                    {/* SKILL PROGRAMMES DROPDOWN */}
                    {menu.type === "skill" && (
                      <div className="skill-dropdown">
                        <h4 className="skill-dropdown-heading">
                          {menu.heading}
                        </h4>

                        {menu.items?.map((item) => (
                          <div
                            className={`skill-dropdown-item ${
                              activeSubmenu === item.label ? "submenu-active" : ""
                            }`}
                            key={item.label}
                            onMouseEnter={() => {
                              if (isDesktop()) {
                                setActiveSubmenu(
                                  item.submenu ? item.label : null
                                );
                              }
                            }}
                            onMouseLeave={() => {
                              if (isDesktop()) {
                                setActiveSubmenu(null);
                              }
                            }}
                          >
                            <button
                              className="skill-dropdown-trigger"
                              onClick={() => {
                                if (item.submenu) {
                                  toggleSubmenu(item.label);
                                } else {
                                  closeMenus();
                                }
                              }}
                              aria-expanded={
                                activeSubmenu === item.label
                              }
                            >
                              <span>{item.label}</span>

                              {item.submenu && (
                                <ChevronRight size={19} />
                              )}
                            </button>

                            {/* SECOND LEVEL DROPDOWN */}
                            {item.submenu &&
                              activeSubmenu === item.label && (
                                <div className="skill-submenu">
                                  {item.submenu.map(([label, url]) => (
                                    <a
                                      href={url}
                                      key={label}
                                      onClick={closeMenus}
                                    >
                                      {label}
                                    </a>
                                  ))}
                                </div>
                              )}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* OTHER NAVIGATION DROPDOWNS */}
                    {menu.type === "standard" &&
                      menu.groups?.map((group) => (
                        <div
                          className="dropdown-group"
                          key={group.title}
                        >
                          <h4>{group.title}</h4>

                          {group.links.map(([label, url]) => (
                            <a
                              href={url}
                              key={label}
                              onClick={closeMenus}
                            >
                              {label}
                            </a>
                          ))}
                        </div>
                      ))}
                  </div>
                )}
              </div>
            ))}

            {/* SIMPLE NAVIGATION LINKS */}
            <a
              href="/uk/blog"
              className="navigation-simple-link"
              onClick={closeMenus}
            >
              BLOG
            </a>

            <a
              href="/uk/about-us"
              className="navigation-simple-link"
              onClick={closeMenus}
            >
              ABOUT US
            </a>

            <a
              href="/uk/contact-us"
              className="navigation-simple-link"
              onClick={closeMenus}
            >
              CONTACT US
            </a>

            {/* ENROL BUTTON */}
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
