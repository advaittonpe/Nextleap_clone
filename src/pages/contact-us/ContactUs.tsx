
import { useState } from "react";
import type { FormEvent } from "react";

import "./ContactUs.css";
import { useRegion } from "../../context/RegionContext";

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

export default function ContactUs() {
  const { config } = useRegion();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Generate Google Map URL using the selected region's address
  const mapAddress = encodeURIComponent(
    config.officeLines.join(", ")
  );

  const mapUrl = `https://maps.google.com/maps?q=${mapAddress}&output=embed`;

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setSuccessMessage("");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const enquiryData = {
      name: String(formData.get("name") || "").trim(),
      course: String(formData.get("course") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      concern: String(formData.get("concern") || "").trim(),
    };

    try {
      setIsSubmitting(true);

      const response = await fetch(
        "http://localhost:5000/api/contact-enquiries",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(enquiryData),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to submit your enquiry."
        );
      }

      setSuccessMessage(
        "Thank you! Your enquiry has been submitted successfully. Our team will contact you soon."
      );

      form.reset();
    } catch (error) {
      console.error("Contact form submission failed:", error);

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="contact-page">

      {/* CONTACT BANNER */}
      <section className="contact-banner">
        <div className="contact-banner-shape contact-shape-one"></div>
        <div className="contact-banner-shape contact-shape-two"></div>
        <div className="contact-banner-shape contact-shape-three"></div>

        <div className="contact-banner-content">
          <h1>Contact Us</h1>

          <div className="contact-breadcrumb">
            <span>⌂</span>
            <a href={`/${config.code}`}>Home</a>
            <span>/</span>
            <span>Contact Us</span>
          </div>
        </div>
      </section>

      {/* CONTACT DETAILS AND CONSULTATION FORM */}
      <section className="contact-main">

        {/* LEFT SIDE - CONTACT DETAILS */}
        <div className="contact-details">

          <h2>
            For assistance, please contact our support team.
          </h2>

          {/* PHONE */}
          <div className="contact-detail-item">
            <div className="contact-detail-icon phone-icon">
              <span>☎</span>
            </div>

            <div>
              <h3>Contact Number</h3>

              <a href={`tel:${config.phone}`}>
                {config.phoneDisplay}
              </a>
            </div>
          </div>

          {/* LOCATION */}
          <div className="contact-detail-item">
            <div className="contact-detail-icon location-icon">
              <span>●</span>
            </div>

            <div>
              <h3>Our Location</h3>

              {config.officeLines.map((line, index) => (
                <p key={index}>{line}</p>
              ))}
            </div>
          </div>

          {/* EMAIL */}
          <div className="contact-detail-item">
            <div className="contact-detail-icon email-icon">
              <span>➤</span>
            </div>

            <div>
              <h3>Official Email</h3>

              <a href={`mailto:${config.email}`}>
                {config.email}
              </a>
            </div>
          </div>

        </div>

        {/* RIGHT SIDE - CONSULTATION FORM */}
        <div className="consultation-card">

          <span className="consultation-label">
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

            {/* NAME AND COURSE */}
            <div className="form-row">

              <div className="form-field">
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  required
                  minLength={2}
                  maxLength={100}
                />
              </div>

              <div className="form-field">
                <select
                  name="course"
                  defaultValue=""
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
              </div>

            </div>

            {/* EMAIL AND PHONE */}
            <div className="form-row">

              <div className="form-field">
                <input
                  type="email"
                  name="email"
                  placeholder="Email*"
                  required
                  maxLength={254}
                />
              </div>

              <div className="form-field">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Your Phone Number"
                  maxLength={20}
                />
              </div>

            </div>

            {/* CONCERN */}
            <div className="form-field form-message">
              <textarea
                name="concern"
                placeholder="Tell Us About Your Concern *"
                required
                minLength={5}
                maxLength={2000}
              />
            </div>

            {/* SUCCESS MESSAGE */}
            {successMessage && (
              <p
                role="status"
                style={{
                  color: "green",
                  marginBottom: "12px",
                }}
              >
                {successMessage}
              </p>
            )}

            {/* ERROR MESSAGE */}
            {errorMessage && (
              <p
                role="alert"
                style={{
                  color: "red",
                  marginBottom: "12px",
                }}
              >
                {errorMessage}
              </p>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              className="contact-submit-button"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Get in Touch"}
              {!isSubmitting && <span>→</span>}
            </button>

          </form>
        </div>

      </section>

      {/* GOOGLE MAP */}
      <section className="contact-map-section">

        <div className="contact-map-container">
          <iframe
            src={mapUrl}
            title={`Office location - ${config.name}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

      </section>

    </main>
  );
}
