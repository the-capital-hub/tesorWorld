
import React from "react";
import {
  FiLayers,
  FiAward,
  FiFeather,
  FiHeadphones,
  FiPackage,
  FiPenTool,
} from "react-icons/fi";

import "./WhyChooseUs.css";

const benefits = [
  {
    id: 1,
    icon: <FiLayers />,
    title: "Carefully Curated Collection",
    description:
      "Thoughtfully selected products for beautiful spaces.",
  },
  {
    id: 2,
    icon: <FiAward />,
    title: "Quality & Craftsmanship",
    description:
      "Attention to detail and quality in every selection.",
  },
  {
    id: 3,
    icon: <FiFeather />,
    title: "Multiple Design Choices",
    description:
      "Traditional and contemporary design options.",
  },
  {
    id: 4,
    icon: <FiHeadphones />,
    title: "Customer Focused Assistance",
    description:
      "Helpful guidance throughout your selection journey.",
  },
  {
    id: 5,
    icon: <FiPackage />,
    title: "Safe & Secure Delivery",
    description:
      "Careful delivery support for your orders.",
  },
  {
    id: 6,
    icon: <FiPenTool />,
    title: "Customisation Support",
    description:
      "Options to suit your individual requirements.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="tw-why-section">

      {/* Decorative botanical elements */}
      <div className="tw-why-decoration tw-why-decoration-top" />
      <div className="tw-why-decoration tw-why-decoration-bottom" />

      <div className="tw-why-container">

        {/* Left lifestyle image */}
        <div className="tw-why-visual">

          <div className="tw-why-image-frame">
            <img
              src="/images/home/why-choose-interior.png"
              alt="Elegant luxury interior with premium home décor"
              loading="lazy"
            />

            <div className="tw-why-image-overlay" />

            <div className="tw-why-image-caption">
              <span>THE ART OF BEAUTIFUL LIVING</span>
              <h3>Thoughtfully Chosen.</h3>
              <h3>Beautifully Lived.</h3>
            </div>
          </div>

          <div className="tw-why-image-border" />

          <div className="tw-why-image-number">
            <span>01</span>
            <i />
            <span>TESOR WORLD</span>
          </div>

        </div>

        {/* Right content */}
        <div className="tw-why-content">

          <div className="tw-why-heading">

            <div className="tw-why-eyebrow">
              <span />
              THE TESOR WORLD DIFFERENCE
              <span />
            </div>

            <h2>
              Why Choose
              <span>Tesor World?</span>
            </h2>

            <p>
              We believe that great interiors begin with the
              right products, quality craftsmanship and
              attention to detail.
            </p>

            <div className="tw-why-ornament">
              <span />
              <i>✧</i>
              <span />
            </div>

          </div>

          {/* Benefits grid */}
          <div className="tw-why-grid">

            {benefits.map((benefit) => (
              <article
                className="tw-why-card"
                key={benefit.id}
              >

                <div className="tw-why-icon-box">
                  {benefit.icon}
                </div>

                <div className="tw-why-card-content">
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>

              </article>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
