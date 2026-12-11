
import {
  Phone,
  MapPin,
  Send,
  ArrowRight,
} from "lucide-react";

import "./ContactSection.css";

const courses = [
  "Data Analytics",
  "Data Science",
  "Generative AI",
  "Cyber Security",
  "Science Tuition",
  "English Tuition",
  "English Language Course",
  "French Language Course",
  "German Language Course",
];

export default function ContactSection() {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    const formData = new FormData(form);

    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const phone = String(formData.get("phone") || "");
    const course = String(formData.get("course") || "");
    const message = String(formData.get("message") || "");

    const subject = encodeURIComponent("Free Consultation Request");
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nCourse: ${course}\n\nMessage:\n${message}`
    );

    window.location.href =
      `mailto:support@nextleapeducation.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        {/* LEFT CONTACT INFORMATION */}

        <div className="contact-information">

          <h2>
            For assistance, please
            <br />
            contact our support
            <br />
            team.
          </h2>

          <div className="contact-detail">

            <div className="contact-detail-icon phone-icon">
              <Phone size={25} fill="white" />
            </div>

            <div className="contact-detail-content">
              <h3>Contact Number</h3>
              <a href="tel:+447441924582">
                +44 74419 24582
              </a>
            </div>

          </div>

          <div className="contact-detail">

            <div className="contact-detail-icon location-icon">
              <MapPin size={25} fill="white" />
            </div>

            <div className="contact-detail-content">
              <h3>Our Location</h3>
              <p>
                Office 1848 92 Castle Street Belfast
                Northern Ireland BT1 1HE, United Kingdom
              </p>
            </div>

          </div>

          <div className="contact-detail">

            <div className="contact-detail-icon email-icon">
              <Send size={25} fill="white" />
            </div>

            <div className="contact-detail-content">
              <h3>Official Email</h3>
              <a href="mailto:support@nextleapeducation.com">
                support@nextleapeducation.com
              </a>
            </div>

          </div>

        </div>

        {/* RIGHT CONSULTATION FORM */}

        <div className="consultation-card">

          <span className="consultation-badge">
            FREE CONSULTATION
          </span>

          <p className="consultation-description">
            Fill out the form to get a personalized price quote
            and package solution from our global team of experts.
          </p>

          <form
            className="consultation-form"
            onSubmit={handleSubmit}
          >

            <div className="consultation-fields">

              <input
                type="text"
                name="name"
                placeholder="Name"
                aria-label="Name"
                required
              />

              <select
                name="course"
                defaultValue=""
                aria-label="Select course"
                required
              >
                <option value="" disabled>
                  Select course
                </option>

                {courses.map((course) => (
                  <option key={course} value={course}>
                    {course}
                  </option>
                ))}
              </select>

              <input
                type="email"
                name="email"
                placeholder="Email*"
                aria-label="Email"
                required
              />

              <input
                type="tel"
                name="phone"
                placeholder="Your Phone Number"
                aria-label="Your Phone Number"
              />

              <textarea
                name="message"
                placeholder="Tell Us About Your Concern *"
                aria-label="Tell Us About Your Concern"
                required
              />

            </div>

            <button
              type="submit"
              className="consultation-submit"
            >
              Get in Touch
              <ArrowRight size={17} />
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}
