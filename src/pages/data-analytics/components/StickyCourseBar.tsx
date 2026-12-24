
import { ArrowRight } from "lucide-react";
import "./StickyCourseBar.css";
import { getContactPath } from "../../../utils/contactPath";

export default function StickyCourseBar() {
  const contactPath = getContactPath();
  return (
    <div className="sticky-course-bar">
      {/* Microsoft Partner Badge */}
      <div className="sticky-partner-badge">
        <span className="partner-badge-small">
          MICROSOFT IN EDUCATION
        </span>

        <strong>Global Training</strong>
        <strong>Partner</strong>

        <div className="partner-badge-globe">◎</div>

        <div className="partner-badge-microsoft">
          <span className="microsoft-mini-grid">
            <i />
            <i />
            <i />
            <i />
          </span>
          Microsoft
        </div>
      </div>

      {/* Course Information */}
      <div className="sticky-course-info">
        <h3>
          Turn data into your next{" "}
          <span>career move</span> – start today
        </h3>

        <p>
          3 months · Excel · SQL · Power BI · Tableau · Python ·
          Placement support included
        </p>
      </div>

      {/* Pricing and Actions */}
      <div className="sticky-course-actions">
        <span className="sticky-old-price">£2,299</span>

        <a
          href={contactPath}
          className="sticky-enrol-button"
        >
          Enrol – from £1,699
          <ArrowRight size={19} />
        </a>

        <a
          href={contactPath}
          className="sticky-call-button"
        >
          Book Free Call
        </a>
      </div>
    </div>
  );
}
