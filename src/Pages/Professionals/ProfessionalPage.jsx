
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiCheck,
  FiLayers,
  FiPercent,
  FiBriefcase,
  FiUsers,
  FiHeadphones,
  FiBox,
  FiTool,
  FiTruck,
  FiFileText,
  FiSearch,
  FiShield,
} from "react-icons/fi";
import "./ProfessionalPage.css";

const iconMap = {
  layers: FiLayers,
  percent: FiPercent,
  briefcase: FiBriefcase,
  users: FiUsers,
  support: FiHeadphones,
  box: FiBox,
  tool: FiTool,
  truck: FiTruck,
  file: FiFileText,
  search: FiSearch,
  shield: FiShield,
};

export default function ProfessionalPage({ data }) {
  const [form, setForm] = useState({
    name: "",
    business: "",
    email: "",
    phone: "",
    city: "",
    projectType: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const updateForm = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappNumber = "91XXXXXXXXXX";

    if (whatsappNumber.includes("X")) {
      alert("Please add your verified TESOR WORLD WhatsApp number in ProfessionalPage.jsx.");
      return;
    }

    const message = `
Hello TESOR WORLD,

I am interested in ${data.formTitle}.

Name: ${form.name}
Business / Organisation: ${form.business}
Email: ${form.email}
Phone: ${form.phone}
City: ${form.city}
Project Type: ${form.projectType}
Message: ${form.message || "Not provided"}

Please contact me with more details.
    `;

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );

    setSubmitted(true);
    setForm({
      name: "",
      business: "",
      email: "",
      phone: "",
      city: "",
      projectType: "",
      message: "",
    });
  };

  return (
    <main className="tw-pro-page">
      <div className="tw-pro-breadcrumb">
        <Link to="/">Home</Link>
        <span>›</span>
        <Link to="/professionals">Professionals</Link>
        <span>›</span>
        <span>{data.breadcrumb}</span>
      </div>

      {/* HERO */}
      <section
        className="tw-pro-hero"
        style={{ backgroundImage: `url(${data.heroImage})` }}
      >
        <div className="tw-pro-hero-overlay" />
        <div className="tw-pro-hero-content">
          <span className="tw-pro-eyebrow">{data.eyebrow}</span>
          <h1>{data.heroTitle}</h1>
          <p>{data.heroDescription}</p>
          <a href="#tw-pro-enquiry" className="tw-pro-button">
            {data.heroButton}
            <FiArrowRight />
          </a>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="tw-pro-benefits">
        {data.benefits.map((item, index) => {
          const Icon = iconMap[item.icon] || FiCheck;

          return (
            <div className="tw-pro-benefit" key={index}>
              <Icon />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          );
        })}
      </section>

      {/* INTRO */}
      <section className="tw-pro-intro tw-pro-container">
        <div className="tw-pro-intro-image">
          <img src={data.introImage} alt={data.introImageAlt} />
        </div>

        <div className="tw-pro-intro-content">
          <span className="tw-pro-eyebrow">{data.introEyebrow}</span>
          <h2>{data.introTitle}</h2>
          <p>{data.introDescription}</p>

          <ul>
            {data.introPoints.map((point, index) => (
              <li key={index}>
                <FiCheck />
                {point}
              </li>
            ))}
          </ul>

          <a href="#tw-pro-enquiry" className="tw-pro-text-link">
            {data.introLink}
            <FiArrowRight />
          </a>
        </div>
      </section>

      {/* PROCESS */}
      <section className="tw-pro-process">
        <div className="tw-pro-container">
          <div className="tw-pro-section-heading">
            <span className="tw-pro-eyebrow">A SIMPLE JOURNEY</span>
            <h2>{data.processTitle}</h2>
            <p>{data.processDescription}</p>
          </div>

          <div className="tw-pro-process-grid">
            {data.steps.map((step, index) => {
              const Icon = iconMap[step.icon] || FiCheck;

              return (
                <div className="tw-pro-step" key={index}>
                  <div className="tw-pro-step-icon">
                    <Icon />
                  </div>
                  <span className="tw-pro-step-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  {index !== data.steps.length - 1 && (
                    <FiArrowRight className="tw-pro-step-arrow" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ENQUIRY */}
      <section
        className="tw-pro-enquiry tw-pro-container"
        id="tw-pro-enquiry"
      >
        <div className="tw-pro-enquiry-image">
          <img src={data.formImage} alt={data.formImageAlt} />
          <div className="tw-pro-enquiry-image-caption">
            <span>TESOR WORLD</span>
            <p>{data.imageCaption}</p>
          </div>
        </div>

        <div className="tw-pro-form-card">
          <span className="tw-pro-eyebrow">{data.formEyebrow}</span>
          <h2>{data.formTitle}</h2>
          <p>{data.formDescription}</p>

          {submitted && (
            <div className="tw-pro-success">
              Your enquiry has been prepared. Please send the WhatsApp message
              to complete your enquiry.
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="tw-pro-form-grid">
              <label>
                Full Name *
                <input
                  name="name"
                  value={form.name}
                  onChange={updateForm}
                  placeholder="Your full name"
                  required
                />
              </label>

              <label>
                {data.businessLabel} *
                <input
                  name="business"
                  value={form.business}
                  onChange={updateForm}
                  placeholder={data.businessPlaceholder}
                  required
                />
              </label>

              <label>
                Email Address *
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={updateForm}
                  placeholder="you@example.com"
                  required
                />
              </label>

              <label>
                Phone Number *
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={updateForm}
                  placeholder="Your phone number"
                  pattern="[0-9+() -]{8,18}"
                  required
                />
              </label>

              <label className="tw-pro-full-field">
                City *
                <input
                  name="city"
                  value={form.city}
                  onChange={updateForm}
                  placeholder="Your city"
                  required
                />
              </label>

              <label className="tw-pro-full-field">
                {data.projectLabel} *
                <select
                  name="projectType"
                  value={form.projectType}
                  onChange={updateForm}
                  required
                >
                  <option value="">Select an option</option>
                  {data.projectOptions.map((option) => (
                    <option value={option} key={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="tw-pro-full-field">
                Tell Us About Your Project
                <textarea
                  name="message"
                  value={form.message}
                  onChange={updateForm}
                  placeholder="Share your requirements..."
                  rows="4"
                />
              </label>
            </div>

            <button type="submit" className="tw-pro-submit">
              {data.submitLabel}
              <FiArrowRight />
            </button>

            <small>
              By submitting, you agree to be contacted by TESOR WORLD regarding
              your enquiry.
            </small>
          </form>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="tw-pro-final-cta">
        <span className="tw-pro-eyebrow">LET'S CREATE SOMETHING TIMELESS</span>
        <h2>{data.finalTitle}</h2>
        <p>{data.finalDescription}</p>
        <a href="#tw-pro-enquiry" className="tw-pro-button">
          {data.finalButton}
          <FiArrowRight />
        </a>
      </section>
    </main>
  );
}
