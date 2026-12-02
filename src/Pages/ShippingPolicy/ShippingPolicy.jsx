
import React from "react";
import { Link } from "react-router-dom";
import {
  FiPackage,
  FiTruck,
  FiMapPin,
  FiDatabase,
  FiShield,
  FiHeadphones,
  FiMail,
  FiPhone,
  FiArrowRight,
} from "react-icons/fi";
import "./ShippingPolicy.css";

const shippingSections = [
  {
    icon: FiPackage,
    title: "Order Processing",
    description:
      "Once an order is confirmed, our team begins processing it based on product availability and order specifications.",
  },
  {
    icon: FiTruck,
    title: "Dispatch Timeline",
    description: (
      <ul className="tw-shipping-timeline">
        <li>
          <strong>Ready to ship products:</strong> Generally 3–4 working days.
        </li>
        <li>
          <strong>Customised products:</strong> Generally 5–7 weeks for preparation and dispatch.
        </li>
        <li>
          <strong>Special orders:</strong> Timelines will be communicated separately.
        </li>
      </ul>
    ),
  },
  {
    icon: FiMapPin,
    title: "Delivery Coverage",
    description:
      "We support deliveries across India and selected international destinations, depending on product availability and shipping feasibility.",
  },
  {
    icon: FiDatabase,
    title: "Shipping Charges",
    description:
      "Shipping charges, if applicable, will be communicated during order confirmation.",
  },
  {
    icon: FiShield,
    title: "Damaged Products",
    description:
      "If a product arrives damaged, please contact our customer support team with your order details and supporting photographs.",
  },
  {
    icon: FiHeadphones,
    title: "Delivery Support",
    description:
      "For delivery-related queries, please contact our customer support team. We will be happy to assist you.",
  },
];

export default function ShippingPolicy() {
  return (
    <main className="tw-shipping-page">

      {/* HERO SECTION */}
      <section className="tw-shipping-hero">
        <div className="tw-shipping-hero-content">
          <div className="tw-shipping-eyebrow">
            <span>POLICIES</span>
            <span className="tw-shipping-eyebrow-line" />
          </div>

          <h1>
            Shipping &amp;
            <br />
            Delivery Policy
          </h1>

          <span className="tw-shipping-gold-line" />

          <p>
            At Tesor World, we aim to ensure that every order
            reaches our customers safely and within the expected
            delivery timeline.
          </p>
        </div>

        <div
          className="tw-shipping-hero-image"
          role="img"
          aria-label="Premium Tesor World packaging and home decor"
        />
      </section>

      {/* POLICY INFORMATION */}
      <section className="tw-shipping-information">

        <div className="tw-shipping-grid">
          {shippingSections.map((section, index) => {
            const Icon = section.icon;

            return (
              <article
                className="tw-shipping-card"
                key={section.title}
              >
                <div className="tw-shipping-icon-box">
                  <Icon />
                </div>

                <div className="tw-shipping-card-divider" />

                <div className="tw-shipping-card-content">
                  <span className="tw-shipping-card-number">
                    0{index + 1}
                  </span>

                  <h2>{section.title}</h2>

                  {typeof section.description === "string" ? (
                    <p>{section.description}</p>
                  ) : (
                    section.description
                  )}
                </div>
              </article>
            );
          })}
        </div>

      </section>

      {/* DELIVERY SUPPORT BANNER */}
      <section className="tw-shipping-support">

        <div className="tw-shipping-support-image">
          <div className="tw-shipping-support-image-overlay" />
        </div>

        <div className="tw-shipping-support-content">

          <span className="tw-shipping-support-eyebrow">
            GET IN TOUCH
          </span>

          <h2>Delivery Support</h2>

          <p>
            For any shipping or delivery related assistance,
            feel free to reach out to us.
          </p>

          <div className="tw-shipping-support-actions">

            <a
              href="mailto:tesorworld@gmail.com"
              className="tw-shipping-contact-button"
            >
              <FiMail />
              <span>tesorworld@gmail.com</span>
            </a>

            <a
              href="tel:+919886048525"
              className="tw-shipping-contact-button"
            >
              <FiPhone />
              <span>+91 98860 48525</span>
            </a>

          </div>

        </div>

      </section>

      {/* BOTTOM NOTE */}
      <section className="tw-shipping-bottom">
        <p>
          Need help with an order or delivery?
        </p>

        <Link to="/contact">
          Contact Customer Support
          <FiArrowRight />
        </Link>
      </section>

    </main>
  );
}
