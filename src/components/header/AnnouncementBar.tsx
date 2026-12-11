
import { useState } from "react";
import { X, ArrowRight } from "lucide-react";

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="announcement-bar">
      <div className="announcement-content">
        <p>
          Explore NextLeap's professional programmes
          <span className="announcement-highlight">
            {" "}Build skills for your future
          </span>
        </p>

        <a href="/uk/contact-us" className="announcement-link">
          Talk to a Counsellor
          <ArrowRight size={14} />
        </a>

        <a href="/uk" className="announcement-deal">
          Explore Programmes
        </a>
      </div>

      <button
        className="announcement-close"
        onClick={() => setVisible(false)}
        aria-label="Close announcement"
      >
        <X size={16} />
      </button>
    </div>
  );
}
