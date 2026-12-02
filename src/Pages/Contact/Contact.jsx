
import React, { useState } from "react";
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiClock,
  FiMessageCircle,
  FiSend,
  FiArrowRight,
  FiHeadphones,
  FiTruck,
  FiGrid,
  FiCheckCircle,
} from "react-icons/fi";

import "./Contact.css";

const CONTACT = {
  phone: "+91 98860 48525",
  whatsapp: "919886048525",
  email: "tesorworld@gmail.com",
  address: "HSR Layout: #2612, 27th Main Road, 1st Sector, HSR Layout, Bengaluru 560102. HRBR Layout: No. 404, 2nd Floor, CMR Main Road, HRBR Layout, 2nd Block, Sena Vihar, Kalyan Nagar, Bengaluru, Karnataka 560043.",
  locations: [
    "#2612, 27th Main Road, 1st Sector, HSR Layout, Bengaluru 560102.",
    "No. 404, 2nd Floor, CMR Main Road, HRBR Layout, 2nd Block, Sena Vihar, Kalyan Nagar, Bengaluru, Karnataka 560043.",
  ],
  directions: "https://www.google.com/maps/search/?api=1&query=TESOR+WORLD+Bengaluru",
  hours: [
    { day: "Monday to Saturday", time: "10:00 AM to 7:00 PM" },
    { day: "Sunday", time: "11:00 AM to 6:00 PM" },
  ],
};

const initialForm = {
  name: "",
  email: "",
  phone: "",
  enquiryType: "",
  productCategory: "",
  message: "",
};

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSubmitted(false);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Please enter your full name";
    }

    if (!form.email.trim()) {
      newErrors.email = "Please enter your email";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Please enter your phone number";
    } else if (!/^[0-9]{10}$/.test(form.phone.replace(/\s/g, ""))) {
      newErrors.phone = "Enter a valid 10 digit number";
    }

    if (!form.enquiryType) {
      newErrors.enquiryType = "Please select an enquiry type";
    }

    if (!form.message.trim()) {
      newErrors.message = "Please enter your message";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    if (!/^\d{10,15}$/.test(CONTACT.whatsapp)) {
      alert("Please update the WhatsApp number in Contact.jsx first.");
      return;
    }

    const message = `
Hello TESOR WORLD,

I would like to make an enquiry.

Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Enquiry Type: ${form.enquiryType}
Product / Category: ${form.productCategory || "Not specified"}

Message:
${form.message}

Thank you.
    `;

    const whatsappURL = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    setSubmitted(true);
    setForm(initialForm);
  };

  return (
    <main className="tw-contact">

      {/* HERO SECTION */}
      <section className="tw-contact-hero">
        <div className="tw-contact-hero-overlay"></div>

        <div className="tw-contact-hero-content">
          <span className="tw-contact-eyebrow">
            <span></span>
            GET IN TOUCH
            <span></span>
          </span>

          <h1>Contact Us</h1>

          <p>
            Whether you are looking for a specific home décor product,
            need assistance with an order, have a bulk purchase requirement
            or want to collaborate on an interior project, our team is happy to assist you.
          </p>
        </div>
      </section>

      {/* CONTACT FORM AND DETAILS */}
      <section className="tw-contact-main">
        <div className="tw-contact-container">

          {/* FORM */}
          <div className="tw-contact-form-wrapper">
            <div className="tw-contact-section-heading">
              <h2>Send Us a Message</h2>
              <span></span>
            </div>

            <form
              className="tw-contact-form"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="tw-contact-form-grid">

                <div className="tw-contact-field">
                  <label htmlFor="contact-name">
                    Full Name <span>*</span>
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={form.name}
                    onChange={handleChange}
                  />

                  {errors.name && (
                    <small>{errors.name}</small>
                  )}
                </div>

                <div className="tw-contact-field">
                  <label htmlFor="contact-email">
                    Email Address <span>*</span>
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={handleChange}
                  />

                  {errors.email && (
                    <small>{errors.email}</small>
                  )}
                </div>

                <div className="tw-contact-field">
                  <label htmlFor="contact-phone">
                    Phone Number <span>*</span>
                  </label>

                  <div className="tw-contact-phone-input">
                    <span>+91</span>

                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      placeholder="Enter your phone number"
                      maxLength="10"
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </div>

                  {errors.phone && (
                    <small>{errors.phone}</small>
                  )}
                </div>

                <div className="tw-contact-field">
                  <label htmlFor="contact-type">
                    Enquiry Type <span>*</span>
                  </label>

                  <select
                    id="contact-type"
                    name="enquiryType"
                    value={form.enquiryType}
                    onChange={handleChange}
                  >
                    <option value="">Select an option</option>
                    <option value="Product Enquiry">
                      Product Enquiry
                    </option>
                    <option value="Bulk Order">Bulk Order</option>
                    <option value="Interior Designer / Architect Partnership">Interior Designer / Architect Partnership</option>
                    <option value="Customisation Request">Customisation Request</option>
                    <option value="Product / Category Enquiry">Product / Category Enquiry</option>
                    <option value="Order Support">
                      Order Support
                    </option>
                    <option value="General Enquiry">General Enquiry</option>
                  </select>

                  {errors.enquiryType && (
                    <small>{errors.enquiryType}</small>
                  )}
                </div>

              </div>

              <div className="tw-contact-field">
                <label htmlFor="contact-category">Product / Category Interested In</label>
                <input
                  id="contact-category"
                  type="text"
                  name="productCategory"
                  placeholder="Enter a product or category"
                  value={form.productCategory}
                  onChange={handleChange}
                />
              </div>

              <div className="tw-contact-field tw-contact-message">
                <label htmlFor="contact-message">
                  Message <span>*</span>
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Tell us about your requirement..."
                  value={form.message}
                  onChange={handleChange}
                />

                {errors.message && (
                  <small>{errors.message}</small>
                )}
              </div>

              <button
                type="submit"
                className="tw-contact-submit"
              >
                <FiSend />
                Send Enquiry
              </button>

              {submitted && (
                <p className="tw-contact-success">
                  <FiCheckCircle />
                  Your enquiry is ready to send on WhatsApp.
                </p>
              )}
            </form>
          </div>

          {/* CONTACT INFORMATION */}
          <aside className="tw-contact-info">

            <div className="tw-contact-section-heading">
              <h2>Get in Touch</h2>
              <span></span>
            </div>

            <div className="tw-contact-info-list">

              <div className="tw-contact-info-item">
                <div className="tw-contact-info-icon">
                  <FiPhone />
                </div>

                <div>
                  <h3>Call Us</h3>
                  <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>
                    {CONTACT.phone}
                  </a>
                  <p>+91 70191 69956</p>
                  <p>+91 88614 99007</p>
                </div>
              </div>

              <div className="tw-contact-info-item">
                <div className="tw-contact-info-icon">
                  <FiMessageCircle />
                </div>

                <div className="tw-contact-info-text">
                  <h3>Chat on WhatsApp</h3>
                  <p>{CONTACT.phone}</p>

                  <a
                    className="tw-contact-chat-button"
                    href={`https://wa.me/${CONTACT.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FiMessageCircle />
                    Chat Now
                  </a>
                </div>
              </div>

              <div className="tw-contact-info-item">
                <div className="tw-contact-info-icon">
                  <FiMail />
                </div>

                <div>
                  <h3>Email Us</h3>
                  <a href={`mailto:${CONTACT.email}`}>
                    {CONTACT.email}
                  </a>
                </div>
              </div>

              <div className="tw-contact-info-item">
                <div className="tw-contact-info-icon">
                  <FiMapPin />
                </div>

                <div>
                  <h3>Visit Our Bengaluru Locations</h3>
                  <p><strong>HSR Layout:</strong> {CONTACT.locations[0]}</p>
                  <p><strong>HRBR Layout:</strong> {CONTACT.locations[1]}</p>
                </div>
              </div>

              <div className="tw-contact-info-item tw-contact-hours">
                <div className="tw-contact-info-icon">
                  <FiClock />
                </div>

                <div>
                  <h3>Business Hours</h3>

                  {CONTACT.hours.map((item) => (
                    <p key={item.day}>
                      <strong>{item.day}</strong>
                      <span>{item.time}</span>
                    </p>
                  ))}
                </div>
              </div>

            </div>
          </aside>

        </div>
      </section>

      {/* STUDIO AND MAP */}
      <section className="tw-contact-studio-section">
        <div className="tw-contact-studio-card">

          <div className="tw-contact-studio-content">
            <span>EXPERIENCE TESOR WORLD</span>

            <h2>
              Visit Our
              <br />
              Experience Studio
            </h2>

            <p>
              Explore our curated collections in person
              and get expert guidance for your space.
            </p>

            <a
              href={CONTACT.directions}
              target="_blank"
              rel="noreferrer"
              className="tw-contact-directions"
            >
              <FiMapPin />
              Get Directions
              <FiArrowRight />
            </a>
          </div>

        </div>

        <a
          className="tw-contact-map"
          href={CONTACT.directions}
          target="_blank"
          rel="noreferrer"
          aria-label="Open showroom location in Google Maps"
        >
          <div className="tw-contact-map-content">
            <div className="tw-contact-map-pin">
              <FiMapPin />
            </div>

            <span>TESOR WORLD</span>
            <p>View location on Google Maps</p>
            <FiArrowRight />
          </div>
        </a>
      </section>

      {/* SERVICE BENEFITS */}
      <section className="tw-contact-benefits">
        <div className="tw-contact-benefit">
          <FiHeadphones />

          <div>
            <h3>Expert Assistance</h3>
            <p>Get personalized product guidance.</p>
          </div>
        </div>

        <div className="tw-contact-benefit">
          <FiGrid />

          <div>
            <h3>Project Support</h3>
            <p>For homes, offices and large spaces.</p>
          </div>
        </div>

        <div className="tw-contact-benefit">
          <FiTruck />

          <div>
            <h3>Delivery Support</h3>
            <p>Across select locations in India.</p>
          </div>
        </div>
      </section>

    </main>
  );
};

export default Contact;
