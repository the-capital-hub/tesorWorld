
import React from "react";
import { Link } from "react-router-dom";
import {
  FiFileText,
  FiLayers,
  FiMonitor,
  FiShield,
  FiUsers,
  FiLock,
  FiMail,
  FiPhone,
  FiArrowRight,
} from "react-icons/fi";
import "./PrivacyPolicy.css";

const privacySections = [
  {
    icon: FiFileText,
    title: "Introduction",
    description:
      "This Privacy Policy explains how we collect, use, store and protect your information when you visit our website or interact with our services.",
  },
  {
    icon: FiLayers,
    title: "Information We Collect",
    description:
      "We may collect your name, email address, phone number, billing and shipping address, order details, product preferences, payment transaction information and website usage information.",
  },
  {
    icon: FiMonitor,
    title: "How We Use Your Information",
    description:
      "Your information may be used to process and manage orders, respond to enquiries, provide customer support, share updates and improve our website and services.",
  },
  {
    icon: FiShield,
    title: "Information Security",
    description:
      "We implement appropriate measures to protect customer information against unauthorised access, misuse or disclosure.",
  },
  {
    icon: FiUsers,
    title: "Third Party Services",
    description:
      "Certain services, including payment gateways, delivery partners and website analytics providers, may process information according to their respective privacy policies.",
  },
  {
    icon: FiLock,
    title: "Your Privacy Matters",
    description:
      "We respect your privacy and are committed to protecting the personal information you share with us.",
  },
];

export default function PrivacyPolicy() {
  return (
    <main className="tw-privacy-page">

      {/* HERO SECTION */}
      <section className="tw-privacy-hero">

        <div className="tw-privacy-hero-content">

          <div className="tw-privacy-eyebrow">
            <span>POLICIES</span>
            <span className="tw-privacy-eyebrow-line" />
          </div>

          <h1>
            Privacy
            <br />
            Policy
          </h1>

          <span className="tw-privacy-gold-line" />

          <p>
            Your privacy is important to us. This Policy explains
            how Tesor World collects, uses, protects and manages
            your information.
          </p>

        </div>

        <div
          className="tw-privacy-hero-image"
          role="img"
          aria-label="Luxury gold lock and elegant home decor"
        />

      </section>

      {/* PRIVACY INFORMATION */}
      <section className="tw-privacy-information">

        <div className="tw-privacy-grid">

          {privacySections.map((section, index) => {
            const Icon = section.icon;

            return (
              <article
                className="tw-privacy-card"
                key={section.title}
              >

                <div className="tw-privacy-card-top">

                  <div className="tw-privacy-icon-box">
                    <Icon />
                  </div>

                  <span className="tw-privacy-card-number">
                    0{index + 1}
                  </span>

                </div>

                <span className="tw-privacy-card-line" />

                <div className="tw-privacy-card-content">

                  <h2>{section.title}</h2>

                  <p>{section.description}</p>

                </div>

              </article>
            );
          })}

        </div>

      </section>

      {/* INFORMATION WE COLLECT */}
      <section className="tw-privacy-details">

        <div className="tw-privacy-details-heading">

          <span className="tw-privacy-section-label">
            YOUR INFORMATION
          </span>

          <h2>What Information May We Collect?</h2>

          <p>
            Depending on how you interact with Tesor World,
            the following information may be collected.
          </p>

        </div>

        <div className="tw-privacy-data-grid">

          {[
            "Name",
            "Email address",
            "Phone number",
            "Billing and shipping address",
            "Order details",
            "Product preferences",
            "Payment transaction information",
            "Website usage information",
          ].map((item, index) => (
            <div className="tw-privacy-data-item" key={item}>
              <span>0{index + 1}</span>
              <p>{item}</p>
            </div>
          ))}

        </div>

      </section>

      {/* HOW WE USE INFORMATION */}
      <section className="tw-privacy-usage">

        <div className="tw-privacy-usage-heading">

          <span className="tw-privacy-section-label">
            RESPONSIBLE INFORMATION USE
          </span>

          <h2>How We Use Your Information</h2>

        </div>

        <div className="tw-privacy-usage-list">

          {[
            "Process and manage orders.",
            "Respond to product enquiries.",
            "Provide customer support.",
            "Share order and delivery updates.",
            "Improve our website and services.",
            "Communicate relevant offers and promotions, where permitted.",
          ].map((item, index) => (
            <div className="tw-privacy-usage-item" key={item}>
              <span>0{index + 1}</span>
              <p>{item}</p>
            </div>
          ))}

        </div>

      </section>

      {/* CONTACT BANNER */}
      <section className="tw-privacy-contact">

        <div className="tw-privacy-contact-image">
          <div className="tw-privacy-contact-image-overlay" />
        </div>

        <div className="tw-privacy-contact-content">

          <span className="tw-privacy-contact-eyebrow">
            HAVE A QUESTION?
          </span>

          <h2>Contact Us</h2>

          <p>
            For any privacy-related questions or concerns,
            please reach out to our support team.
          </p>

          <div className="tw-privacy-contact-actions">

            <a
              href="mailto:tesorworld@gmail.com"
              className="tw-privacy-contact-button"
            >
              <FiMail />
              <span>tesorworld@gmail.com</span>
            </a>

            <a
              href="tel:+919886048525"
              className="tw-privacy-contact-button"
            >
              <FiPhone />
              <span>+91 98860 48525</span>
            </a>

          </div>

        </div>

      </section>

      {/* BOTTOM LINK */}
      <section className="tw-privacy-bottom">

        <p>
          Your privacy is important to us.
        </p>

        <Link to="/contact">
          Contact Customer Support
          <FiArrowRight />
        </Link>

      </section>

    </main>
  );
}
