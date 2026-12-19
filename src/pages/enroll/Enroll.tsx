
import { useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import "./Enroll.css";

interface Country {
  code: string;
  name: string;
  currency: string;
  locale: string;
  exchangeRate: number;
  phoneCode: string;
}

interface Coupon {
  code: string;
  discount: number;
  description: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  program?: string;
  street?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  addressCountry?: string;
}

const countries: Country[] = [
  {
    code: "uk",
    name: "United Kingdom",
    currency: "GBP",
    locale: "en-GB",
    exchangeRate: 1,
    phoneCode: "+44",
  },
  {
    code: "in",
    name: "India",
    currency: "INR",
    locale: "en-IN",
    exchangeRate: 110,
    phoneCode: "+91",
  },
  {
    code: "us",
    name: "United States",
    currency: "USD",
    locale: "en-US",
    exchangeRate: 1.27,
    phoneCode: "+1",
  },
  {
    code: "au",
    name: "Australia",
    currency: "AUD",
    locale: "en-AU",
    exchangeRate: 1.95,
    phoneCode: "+61",
  },
];

const availableCoupons: Coupon[] = [
  {
    code: "NEXT10",
    discount: 10,
    description: "10% discount applied",
  },
  {
    code: "LEARN15",
    discount: 15,
    description: "15% discount applied",
  },
  {
    code: "WELCOME20",
    discount: 20,
    description: "20% discount applied",
  },
];

function parseAmount(value: string): number {
  const parsed = Number(value.replace(/[^\d.]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
}

function formatPrice(amount: number, country: Country): string {
  return new Intl.NumberFormat(country.locale, {
    style: "currency",
    currency: country.currency,
    maximumFractionDigits: country.currency === "INR" ? 0 : 2,
  }).format(amount);
}

export default function Enroll() {
  const navigate = useNavigate();
  const { region } = useParams();
  const [searchParams] = useSearchParams();

  const selectedProgram =
    searchParams.get("program") || "Data Analytics Programme";

  const selectedAmount =
    searchParams.get("amount") || "£1,699";

  const initialCountry =
    countries.find((country) => country.code === region?.toLowerCase()) ||
    countries[0];

  const baseGBPPrice = parseAmount(selectedAmount);

  // Country and personal details
  const [countryCode, setCountryCode] = useState(initialCountry.code);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [program, setProgram] = useState(selectedProgram);

  // Address
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [addressCountry, setAddressCountry] = useState(
    initialCountry.name
  );

  // Coupon
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [couponMessage, setCouponMessage] = useState("");
  const [couponStatus, setCouponStatus] = useState<
    "success" | "error" | ""
  >("");

  // Payment and validation
  const [paymentMethod, setPaymentMethod] = useState("stripe");
  const [errors, setErrors] = useState<FormErrors>({});
  const [formMessage, setFormMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedCountry =
    countries.find((country) => country.code === countryCode) ||
    countries[0];

  // Currency conversion
  const convertedAmount = baseGBPPrice * selectedCountry.exchangeRate;

  // Discount calculation (display only; backend must validate coupons)
  const discountAmount = appliedCoupon
    ? convertedAmount * (appliedCoupon.discount / 100)
    : 0;

  const finalAmount = Math.max(0, convertedAmount - discountAmount);

  const formattedOriginalPrice = formatPrice(
    convertedAmount,
    selectedCountry
  );

  const formattedDiscount = formatPrice(
    discountAmount,
    selectedCountry
  );

  const formattedFinalPrice = formatPrice(
    finalAmount,
    selectedCountry
  );

  // Clear validation errors
  const clearFieldError = (field: keyof FormErrors) => {
    setErrors((previous) => ({
      ...previous,
      [field]: undefined,
    }));

    setFormMessage("");
  };

  // Country change
  const handleCountryChange = (value: string) => {
    const country = countries.find((item) => item.code === value);

    if (!country) return;

    setCountryCode(value);
    setAddressCountry(country.name);

    setCouponMessage("");
    setCouponStatus("");
  };

  // Apply coupon (frontend preview only)
  const handleCouponApply = () => {
    if (!coupon.trim()) {
      setAppliedCoupon(null);
      setCouponStatus("error");
      setCouponMessage("Please enter a coupon code.");
      return;
    }

    const matchingCoupon = availableCoupons.find(
      (item) => item.code === coupon.trim().toUpperCase()
    );

    if (!matchingCoupon) {
      setAppliedCoupon(null);
      setCouponStatus("error");
      setCouponMessage(
        "Invalid coupon code. Please try another code."
      );
      return;
    }

    setAppliedCoupon(matchingCoupon);
    setCoupon(coupon.trim().toUpperCase());
    setCouponStatus("success");
    setCouponMessage(matchingCoupon.description);
  };

  // Remove coupon
  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCoupon("");
    setCouponMessage("Coupon removed.");
    setCouponStatus("");
  };

  // Form validation
  const validateForm = (): FormErrors => {
    const newErrors: FormErrors = {};

    if (!fullName.trim()) {
      newErrors.fullName = "Please enter your full name.";
    } else if (fullName.trim().length < 2) {
      newErrors.fullName = "Name must contain at least 2 characters.";
    } else if (/\d/.test(fullName)) {
      newErrors.fullName = "Name cannot contain numbers.";
    }

    if (!email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    const phoneDigits = phone.replace(/\D/g, "");

    if (!phone.trim()) {
      newErrors.phone = "Please enter your phone number.";
    } else if (
      phoneDigits.length < 7 ||
      phoneDigits.length > 15
    ) {
      newErrors.phone = "Please enter a valid phone number.";
    }

    if (!program.trim()) {
      newErrors.program = "Please select a programme.";
    }

    if (!street.trim()) {
      newErrors.street = "Please enter your street address.";
    }

    if (!city.trim()) {
      newErrors.city = "Please enter your city.";
    }

    if (!state.trim()) {
      newErrors.state = "Please enter your state.";
    }

    if (!zipCode.trim()) {
      newErrors.zipCode = "Please enter your ZIP or postal code.";
    }

    if (!addressCountry.trim()) {
      newErrors.addressCountry = "Please enter your country.";
    }

    return newErrors;
  };

  // Submit enrolment to backend
  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (isSubmitting) return;

    const validationErrors = validateForm();

    setErrors(validationErrors);
    setFormMessage("");

    if (Object.keys(validationErrors).length > 0) {
      setFormMessage(
        "Please correct the highlighted fields before continuing."
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/enrollments",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            fullName: fullName.trim(),
            email: email.trim(),
            phone: phone.trim(),
            country: selectedCountry.name,
            currency: selectedCountry.currency,
            program,
            programmePrice: convertedAmount,
            streetAddress: street.trim(),
            city: city.trim(),
            state: state.trim(),
            zipCode: zipCode.trim(),
            billingCountry: addressCountry.trim(),
            couponCode: appliedCoupon?.code || null,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to submit enrolment."
        );
      }

      setFormMessage(
        `Enrolment submitted successfully! Your reference ID is ${result.enrollment.id}. Payment is still pending.`
      );
    } catch (error) {
      console.error("Enrolment submission error:", error);

      setFormMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="enroll-page">
      <button
        type="button"
        className="enroll-back-button"
        onClick={() => navigate(`/${region || "uk"}`)}
      >
        <span>🏠</span> Back to Home
      </button>

      <div className="enroll-layout">

        {/* LEFT: ENROLMENT FORM */}

        <section className="enroll-form-card">
          <div className="enroll-form-heading">
            <h1>Enrol Now in NextLeap Education</h1>

            <p>
              Start your journey in Generative AI, Data Science or
              Data Analytics. Secure your seat today and accelerate
              your career.
            </p>
          </div>

          <form
            className="enroll-form"
            onSubmit={handleSubmit}
            noValidate
          >

            {/* COUNTRY */}

            <div className="enroll-field">
              <label htmlFor="enroll-country">
                Select Country &amp; Currency
              </label>

              <select
                id="enroll-country"
                value={countryCode}
                onChange={(event) =>
                  handleCountryChange(event.target.value)
                }
              >
                {countries.map((country) => (
                  <option key={country.code} value={country.code}>
                    {country.name} ({country.currency})
                  </option>
                ))}
              </select>
            </div>

            {/* NAME */}

            <div className="enroll-field">
              <label htmlFor="enroll-name">Full Name</label>

              <input
                id="enroll-name"
                type="text"
                placeholder="Your name"
                value={fullName}
                onChange={(event) => {
                  setFullName(event.target.value);
                  clearFieldError("fullName");
                }}
                autoComplete="name"
                aria-invalid={!!errors.fullName}
                required
              />

              {errors.fullName && (
                <span className="enroll-error">{errors.fullName}</span>
              )}
            </div>

            {/* EMAIL */}

            <div className="enroll-field">
              <label htmlFor="enroll-email">Email</label>

              <input
                id="enroll-email"
                type="email"
                placeholder="you@email.com"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  clearFieldError("email");
                }}
                autoComplete="email"
                aria-invalid={!!errors.email}
                required
              />

              {errors.email && (
                <span className="enroll-error">{errors.email}</span>
              )}
            </div>

            {/* PHONE */}

            <div className="enroll-field">
              <label htmlFor="enroll-phone">Phone Number</label>

              <input
                id="enroll-phone"
                type="tel"
                placeholder={`e.g. ${selectedCountry.phoneCode} 123456789`}
                value={phone}
                onChange={(event) => {
                  setPhone(event.target.value);
                  clearFieldError("phone");
                }}
                autoComplete="tel"
                aria-invalid={!!errors.phone}
                required
              />

              {errors.phone && (
                <span className="enroll-error">{errors.phone}</span>
              )}
            </div>

            {/* PROGRAMME */}

            <div className="enroll-field">
              <label htmlFor="enroll-program">Program</label>

              <input
                id="enroll-program"
                type="text"
                value={program}
                onChange={(event) => {
                  setProgram(event.target.value);
                  clearFieldError("program");
                }}
                aria-invalid={!!errors.program}
                required
              />

              {errors.program && (
                <span className="enroll-error">{errors.program}</span>
              )}
            </div>

            {/* ORIGINAL PRICE */}

            <div className="enroll-field">
              <label htmlFor="enroll-amount">Programme Price</label>

              <input
                id="enroll-amount"
                type="text"
                value={formattedOriginalPrice}
                readOnly
              />

              <span className="enroll-currency-note">
                Currency: {selectedCountry.currency}
              </span>
            </div>

            {/* ADDRESS */}

            <div className="enroll-field">
              <label htmlFor="enroll-street">Address</label>

              <input
                id="enroll-street"
                type="text"
                placeholder="Street address"
                value={street}
                onChange={(event) => {
                  setStreet(event.target.value);
                  clearFieldError("street");
                }}
                autoComplete="street-address"
                aria-invalid={!!errors.street}
              />

              {errors.street && (
                <span className="enroll-error">{errors.street}</span>
              )}

              <div className="enroll-address-grid">

                <div className="enroll-address-field">
                  <input
                    type="text"
                    placeholder="City"
                    value={city}
                    onChange={(event) => {
                      setCity(event.target.value);
                      clearFieldError("city");
                    }}
                    aria-label="City"
                    aria-invalid={!!errors.city}
                  />

                  {errors.city && (
                    <span className="enroll-error">{errors.city}</span>
                  )}
                </div>

                <div className="enroll-address-field">
                  <input
                    type="text"
                    placeholder="State"
                    value={state}
                    onChange={(event) => {
                      setState(event.target.value);
                      clearFieldError("state");
                    }}
                    aria-label="State"
                    aria-invalid={!!errors.state}
                  />

                  {errors.state && (
                    <span className="enroll-error">{errors.state}</span>
                  )}
                </div>

                <div className="enroll-address-field">
                  <input
                    type="text"
                    placeholder="Zip Code"
                    value={zipCode}
                    onChange={(event) => {
                      setZipCode(event.target.value);
                      clearFieldError("zipCode");
                    }}
                    aria-label="ZIP or postal code"
                    aria-invalid={!!errors.zipCode}
                  />

                  {errors.zipCode && (
                    <span className="enroll-error">{errors.zipCode}</span>
                  )}
                </div>

                <div className="enroll-address-field">
                  <input
                    type="text"
                    placeholder="Country"
                    value={addressCountry}
                    onChange={(event) => {
                      setAddressCountry(event.target.value);
                      clearFieldError("addressCountry");
                    }}
                    aria-label="Country"
                    aria-invalid={!!errors.addressCountry}
                  />

                  {errors.addressCountry && (
                    <span className="enroll-error">
                      {errors.addressCountry}
                    </span>
                  )}
                </div>

              </div>
            </div>

            {/* COUPON */}

            <div className="enroll-field">
              <label htmlFor="enroll-coupon">
                Coupon Code (optional)
              </label>

              <div className="enroll-coupon-row">
                <input
                  id="enroll-coupon"
                  type="text"
                  placeholder="Enter coupon"
                  value={coupon}
                  onChange={(event) => {
                    setCoupon(event.target.value.toUpperCase());
                    setAppliedCoupon(null);
                    setCouponMessage("");
                    setCouponStatus("");
                  }}
                />

                <button
                  type="button"
                  className="enroll-apply-button"
                  onClick={handleCouponApply}
                >
                  Apply
                </button>
              </div>

              {couponMessage && (
                <p
                  className={`enroll-coupon-message ${
                    couponStatus === "success"
                      ? "coupon-success"
                      : "coupon-error"
                  }`}
                  role="status"
                >
                  {couponMessage}
                </p>
              )}

              {/* DEMO COUPON CODES */}

              <div className="enroll-coupon-hints">
                Try: NEXT10, LEARN15 or WELCOME20
              </div>
            </div>

            {/* PRICE SUMMARY */}

            <div className="enroll-price-summary">
              <div className="enroll-price-line">
                <span>Original Price</span>
                <span>{formattedOriginalPrice}</span>
              </div>

              <div className="enroll-price-line">
                <span>
                  Discount
                  {appliedCoupon && (
                    <span className="enroll-discount-label">
                      {" "}({appliedCoupon.discount}%)
                    </span>
                  )}
                </span>

                <span className="enroll-discount-value">
                  -{formattedDiscount}
                </span>
              </div>

              <div className="enroll-price-total">
                <strong>Final Payable Amount</strong>
                <strong>{formattedFinalPrice}</strong>
              </div>

              {appliedCoupon && (
                <button
                  type="button"
                  className="enroll-remove-coupon"
                  onClick={handleRemoveCoupon}
                >
                  Remove coupon
                </button>
              )}
            </div>

            {/* PAYMENT METHOD */}

            <div className="enroll-field enroll-payment-field">
              <label>Select Payment Method</label>

              <label className="enroll-payment-option">
                <input
                  type="radio"
                  name="payment"
                  value="stripe"
                  checked={paymentMethod === "stripe"}
                  onChange={(event) =>
                    setPaymentMethod(event.target.value)
                  }
                />

                <span className="enroll-radio-indicator" />
                <span>Stripe</span>
              </label>
            </div>

            {/* FORM MESSAGE */}

            {formMessage && (
              <div
                className="enroll-form-message"
                role="alert"
              >
                {formMessage}
              </div>
            )}

            {/* SUBMIT */}

            <button
              type="submit"
              className="enroll-submit-button"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Enrol Now"}
              {!isSubmitting && <span>→</span>}
            </button>
          </form>

          <p className="enroll-terms">
            By enrolling, you agree to be contacted by NextLeap Education
            regarding your selected program and confirm that you have
            read and accepted the{" "}
            <a href="#terms">Terms &amp; Conditions</a>,{" "}
            <a href="#privacy">Refund Policy</a>.
          </p>
        </section>

        {/* RIGHT: INFORMATION CARD */}

        <aside className="enroll-info-card">
          <div className="enroll-logo">
            <span className="enroll-logo-text">
              NEXT<span>LEAP</span>
            </span>
          </div>

          <h2>Next Leap Education</h2>

          <p className="enroll-info-description">
            Enroll today and start building real-world skills in AI,
            Data Science, and Analytics.
          </p>

          <div className="enroll-info-indicator">
            <span />
          </div>

          <p className="enroll-info-footer">
            Industry-ready curriculum, live mentorship, real projects,
            and placement support — all designed to help you succeed.
          </p>
        </aside>
      </div>
    </main>
  );
}
