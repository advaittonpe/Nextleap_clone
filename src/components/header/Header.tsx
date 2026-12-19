
import { Fragment, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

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

// ==========================================
// SKILL PROGRAMMES
// ==========================================

const courses: CourseLink[] = [
  ["Data Analytics", "/data-analytics"],
  ["Data Science", "/data-science"],
  ["Generative AI", "/generative-ai"],
  ["Agentic AI", "/agentic-ai"],
  ["Cyber Security", "/cyber-security"],
  ["Investment Banking", "/investment-banking"],
  ["Supply Chain & Logistics", "/supply-chain-logistics"],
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
          ["Accreditations", "/accreditations"],
          ["Career Paths", "/career-paths"],
          ["Industry Projects", "/industry-projects"],
          ["Career Support", "/placement-support"],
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
          ["E-Books", "/ebooks"],
          ["Career Guides", "/career-guides"],
          ["Success Stories", "/success-stories"],
          ["FAQs", "/faq"],
          ["Blog", "/blog"],
        ],
      },
    ],
  },
];

// ==========================================
// COUNTRIES
// ==========================================

const countries: Record<string, { name: string; flag: string }> = {
  uk: { name: "UK", flag: "🇬🇧" },
  in: { name: "IND", flag: "🇮🇳" },
  us: { name: "US", flag: "🇺🇸" },
  au: { name: "AUS", flag: "🇦🇺" },
};

// ==========================================
// INDIA-SPECIFIC NAVIGATION
// ==========================================

const indiaMenus: NavigationMenu[] = [
  menus[0],
  {
    label: "LANGUAGE COURSES",
    type: "standard",
    groups: [
      {
        title: "",
        links: [
          ["All Language Courses", "/languages"],
          ["English", "/languages/english"],
          ["French", "/languages/french"],
          ["German", "/languages/german"],
        ],
      },
    ],
  },
  menus[2],
];

// ==========================================
// HEADER COMPONENT
// ==========================================

export default function Header() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [countryOpen, setCountryOpen] = useState(false);

  const menuCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const location = useLocation();
  const navigate = useNavigate();

  // Current region
  const pathParts = location.pathname.split("/");
  const region = countries[pathParts[1]] ? pathParts[1] : "uk";

  const currentCountry = countries[region];

  // India gets additional language menu
  const regionMenus = region === "in" ? indiaMenus : menus;

  // Add region prefix to navigation links
  const regionPath = (path: string) => `/${region}${path}`;

  // ==========================================
  // MENU HELPERS
  // ==========================================

  const cancelMenuClose = () => {
    if (menuCloseTimer.current) {
      clearTimeout(menuCloseTimer.current);
      menuCloseTimer.current = null;
    }
  };

  const closeMenus = () => {
    cancelMenuClose();
    setActiveMenu(null);
    setActiveSubmenu(null);
    setMobileOpen(false);
    setCountryOpen(false);
  };

  const handleMenuEnter = (label: string) => {
    cancelMenuClose();
    setActiveMenu(label);
    setActiveSubmenu(null);
  };

  const handleMenuLeave = () => {
    cancelMenuClose();

    menuCloseTimer.current = setTimeout(() => {
      setActiveMenu(null);
      setActiveSubmenu(null);
      menuCloseTimer.current = null;
    }, 300);
  };

  const isDesktop = () => window.innerWidth > 1050;

  // ==========================================
  // CHANGE REGION
  // ==========================================

  const changeRegion = (newRegion: string) => {
    const currentPath = location.pathname;

    const pagePath = currentPath.replace(/^\/(uk|in|us|au)/, "");

    // Language pages are India-specific.
    // Redirect to the new region homepage when switching away.
    const nextPath =
      newRegion !== "in" &&
      (pagePath.startsWith("/languages") ||
        pagePath.startsWith("/india/classes-1-10"))
        ? `/${newRegion}`
        : `/${newRegion}${pagePath}`;

    navigate(`${nextPath}${location.search}${location.hash}`);

    closeMenus();
  };

  // ==========================================
  // TOGGLE MENUS
  // ==========================================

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

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <header className="site-header">
      <AnnouncementBar />

      {/* UTILITY BAR */}
      <div className="utility-bar">
        <div className="utility-container">
          <div className="utility-left">
            <a
              href={regionPath("/verify-certificate")}
              className="verify-link"
            >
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
            <a
              href={regionPath("/contact-us")}
              className="strategy-button"
            >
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

            <a
              href="tel:+447441924582"
              className="utility-action"
            >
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
            href={`/${region}`}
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
              onClick={() => {
                setCountryOpen(!countryOpen);
                setActiveMenu(null);
                setActiveSubmenu(null);
              }}
              aria-expanded={countryOpen}
            >
              <span className="uk-flag">{currentCountry.flag}</span>
              {currentCountry.name}
              <ChevronDown size={13} />
            </button>

            {countryOpen && (
              <div className="country-dropdown">
                {Object.entries(countries).map(([code, country]) => (
                  <a
                    key={code}
                    href={location.pathname.replace(
                      /^\/(uk|in|us|au)/,
                      `/${code}`
                    )}
                    onClick={(e) => {
                      e.preventDefault();
                      changeRegion(code);
                    }}
                  >
                    {country.flag} {country.name}
                  </a>
                ))}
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
            {regionMenus.map((menu) => (
              <Fragment key={menu.label}>
                <div
                  className={`navigation-item ${
                    menu.type === "skill"
                      ? "skill-navigation-item"
                      : ""
                  }`}
                  onMouseEnter={() => {
                    if (isDesktop()) {
                      handleMenuEnter(menu.label);
                    }
                  }}
                  onMouseLeave={() => {
                    if (isDesktop()) {
                      handleMenuLeave();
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
                          : menu.label === "LANGUAGE COURSES"
                          ? "india-language-dropdown"
                          : ""
                      }`}
                    >
                      {/* SKILL PROGRAMMES */}
                      {menu.type === "skill" && (
                        <div className="skill-dropdown">
                          <h4 className="skill-dropdown-heading">
                            {menu.heading}
                          </h4>

                          {menu.items?.map((item) => (
                            <div
                              className={`skill-dropdown-item ${
                                activeSubmenu === item.label
                                  ? "submenu-active"
                                  : ""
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
                                        href={regionPath(url)}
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

                      {/* STANDARD DROPDOWNS */}
                      {menu.type === "standard" &&
                        menu.groups?.map((group) => (
                          <div
                            className="dropdown-group"
                            key={group.title || menu.label}
                          >
                            {group.title && <h4>{group.title}</h4>}

                            {group.links.map(([label, url]) => (
                              <a
                                href={regionPath(url)}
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

                {/* INDIA: CLASSES 1–10 */}
                {region === "in" &&
                  menu.label === "SKILL PROGRAMMES" && (
                    <a
                      href={regionPath("/india/classes-1-10")}
                      className="navigation-simple-link india-classes-link"
                      onClick={closeMenus}
                    >
                      CLASSES 1–10
                    </a>
                  )}
              </Fragment>
            ))}

            {/* SIMPLE NAVIGATION LINKS */}
            <a
              href={regionPath("/blog")}
              className="navigation-simple-link"
              onClick={closeMenus}
            >
              BLOG
            </a>

            <a
              href={regionPath("/about-us")}
              className="navigation-simple-link"
              onClick={closeMenus}
            >
              ABOUT US
            </a>

            <a
              href={regionPath("/contact-us")}
              className="navigation-simple-link"
              onClick={closeMenus}
            >
              CONTACT US
            </a>

            {/* ENROL BUTTON */}
            <a
              href={regionPath("/enroll")}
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
