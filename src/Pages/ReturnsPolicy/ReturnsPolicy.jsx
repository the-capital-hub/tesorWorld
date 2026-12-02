
import React from "react";
import { Link } from "react-router-dom";
import {
  FiPackage,
  FiClipboard,
  FiShield,
  FiRefreshCw,
  FiRepeat,
  FiSliders,
  FiMail,
  FiPhone,
  FiArrowRight,
} from "react-icons/fi";
import "./ReturnsPolicy.css";

const policySections = [
  {
    icon: FiPackage,
    title: "Return Eligibility",
    description:
      "Returns or exchanges may be considered if a product arrives damaged, an incorrect product is delivered, or a manufacturing defect is identified, where applicable.",
  },
  {
    icon: FiClipboard,
    title: "Return Request Process",
    description:
      "Contact our customer support team, share your order details, explain the issue and provide supporting photographs or videos for review.",
  },
  {
    icon: FiShield,
    title: "Product Verification",
    description:
      "Our team will review your return request and the supporting information before confirming whether the request is eligible under the applicable policy.",
  },
  {
    icon: FiRefreshCw,
    title: "Refund Process",
    description:
      "Approved refunds will be processed through the applicable payment method, subject to verification and payment provider timelines.",
  },
  {
    icon: FiRepeat,
    title: "Returns & Exchanges",
    description:
      "Eligible return or exchange requests will be reviewed by our team according to the nature of the issue and the applicable product policy.",
  },
  {
    icon: FiSliders,
    title: "Customised Products Policy",
    description:
      "Customised, personalised and made-to-order products may have specific return and cancellation conditions.",
  },
];

export default function ReturnsPolicy() {
  return (
    <main className="tw-returns-page">

      {/* HERO SECTION */}
      <section className="tw-returns-hero">

        <div className="tw-returns-hero-content">

          <div className="tw-returns-eyebrow">
            <span>POLICIES</span>
            <span className="tw-returns-eyebrow-line" />
          </div>

          <h1>
            Returns, Exchanges
            <br />
            &amp; Refunds
          </h1>

          <span className="tw-returns-gold-line" />

          <p>
            At Tesor World, customer satisfaction is important
            to us. We want you to have a smooth and convenient
            experience with every purchase.
          </p>

        </div>

        <div
          className="tw-returns-hero-image"
          role="img"
          aria-label="Elegant Tesor World return packaging and home decor"
        />

      </section>

      {/* INTRODUCTION */}
      <section className="tw-returns-intro">
        <span className="tw-returns-intro-label">
          YOUR SATISFACTION MATTERS
        </span>

        <h2>
          A Thoughtful Approach to
          <br />
          Every Purchase
        </h2>

        <p>
          We encourage customers to review product descriptions,
          dimensions, materials and specifications before
          confirming their purchases.
        </p>
      </section>

      {/* POLICY CARDS */}
      <section className="tw-returns-information">

        <div className="tw-returns-grid">

          {policySections.map((section, index) => {
            const Icon = section.icon;

            return (
              <article
                className="tw-returns-card"
                key={section.title}
              >

                <div className="tw-returns-card-top">

                  <div className="tw-returns-icon-box">
                    <Icon />
                  </div>

                  <span className="tw-returns-card-number">
                    0{index + 1}
                  </span>

                </div>

                <span className="tw-returns-card-line" />

                <div className="tw-returns-card-content">

                  <h3>{section.title}</h3>

                  <p>{section.description}</p>

                </div>

              </article>
            );
          })}

        </div>

      </section>

      {/* RETURN REQUEST STEPS */}
      <section className="tw-returns-process">

        <div className="tw-returns-process-heading">

          <span className="tw-returns-intro-label">
            HOW IT WORKS
          </span>

          <h2>Return Request Process</h2>

          <p>
            Follow these simple steps to share a return
            or exchange concern with our team.
          </p>

        </div>

        <div className="tw-returns-steps">

          {[
            {
              number: "01",
              title: "Contact Us",
              description:
                "Reach out to our customer support team.",
            },
            {
              number: "02",
              title: "Share Order Details",
              description:
                "Provide your order information.",
            },
            {
              number: "03",
              title: "Explain the Issue",
              description:
                "Describe the concern and share supporting photographs or videos.",
            },
            {
              number: "04",
              title: "Request Review",
              description:
                "Our team will review the request and applicable policy.",
            },
            {
              number: "05",
              title: "Resolution",
              description:
                "Eligible requests will be processed according to the applicable policy.",
            },
          ].map((step) => (
            <div
              className="tw-returns-step"
              key={step.number}
            >

              <span className="tw-returns-step-number">
                {step.number}
              </span>

              <h3>{step.title}</h3>

              <p>{step.description}</p>

            </div>
          ))}

        </div>

      </section>

      {/* IMPORTANT NOTE */}
      <section className="tw-returns-note">

        <div className="tw-returns-note-icon">
          <FiShield />
        </div>

        <div>
          <h3>Important Information</h3>

          <p>
            Customised, personalised and made-to-order products
            may have specific return and cancellation conditions.
            Please contact our team for assistance before
            confirming your purchase.
          </p>
        </div>

      </section>

      {/* CUSTOMER SUPPORT BANNER */}
      <section className="tw-returns-support">

        <div className="tw-returns-support-image">
          <div className="tw-returns-support-image-overlay" />
        </div>

        <div className="tw-returns-support-content">

          <span className="tw-returns-support-eyebrow">
            NEED HELP?
          </span>

          <h2>We're Here for You</h2>

          <p>
            For any queries related to returns, exchanges
            or refunds, our customer support team is
            happy to assist you.
          </p>

          <div className="tw-returns-support-actions">

            <a
              href="mailto:tesorworld@gmail.com"
              className="tw-returns-contact-button"
            >
              <FiMail />
              <span>tesorworld@gmail.com</span>
            </a>

            <a
              href="tel:+919886048525"
              className="tw-returns-contact-button"
            >
              <FiPhone />
              <span>+91 98860 48525</span>
            </a>

          </div>

        </div>

      </section>

      {/* BOTTOM CONTACT */}
      <section className="tw-returns-bottom">

        <p>
          Need assistance with your purchase?
        </p>

        <Link to="/contact">
          Contact Customer Support
          <FiArrowRight />
        </Link>

      </section>

    </main>
  );
}
