
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiHeadphones,
  FiPhone,
  FiMail,
  FiArrowRight,
  FiChevronDown,
} from "react-icons/fi";
import "./FAQ.css";

const faqItems = [
  {
    question: "What products does Tesor World offer?",
    answer:
      "Tesor World offers a wide range of home décor and furnishing products, including furniture, sofas, mandirs, brass idols, curtains, blinds, wallpapers, paintings, garden décor, mattresses and tableware.",
  },
  {
    question: "Can I place bulk orders?",
    answer:
      "Yes. Customers, interior designers, architects and businesses can contact our team for bulk purchase enquiries.",
  },
  {
    question: "Do you offer custom-made products?",
    answer:
      "Customisation is available for selected products, depending on product specifications and requirements.",
  },
  {
    question: "Do you deliver outside Bengaluru?",
    answer:
      "Yes. We support deliveries across India and international destinations, subject to product and location availability.",
  },
  {
    question: "How do I enquire about a product?",
    answer:
      "You can visit the product detail page and use the WhatsApp enquiry option or contact our customer support team.",
  },
  {
    question: "How long does dispatch take?",
    answer:
      "Ready products generally take 3–4 working days for dispatch. Customised products may take approximately 5–7 weeks for preparation and dispatch.",
  },
  {
    question: "Can I visit your stores?",
    answer:
      "Yes. Tesor World has locations in HSR Layout and HRBR Layout, Bengaluru.",
  },
  {
    question: "How can I contact customer support?",
    answer:
      "You can contact us by phone, email or through the website enquiry form.",
  },
  {
    question: "Are product prices fixed?",
    answer:
      "Product prices and availability may vary depending on the product, specifications and customisation requirements. Please confirm the final price before placing your order.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex((current) =>
      current === index ? -1 : index
    );
  };

  return (
    <main className="tw-faq-page">

      {/* HERO SECTION */}
      <section
        className="tw-faq-hero"
        aria-labelledby="faq-page-title"
      >
        <div className="tw-faq-hero-copy">
          <span className="tw-faq-eyebrow">
            HERE TO HELP
          </span>

          <h1 id="faq-page-title">
            Frequently Asked
            <br />
            Questions
          </h1>

          <span className="tw-faq-gold-rule" />

          <p>
            Find answers about our products, bulk orders, customisation,
            delivery, store locations and customer support.
          </p>
        </div>

        <div
          className="tw-faq-hero-image"
          role="img"
          aria-label="Elegant neutral living room with luxury furniture"
        />
      </section>

      {/* FAQ CONTENT */}
      <section
        className="tw-faq-content"
        aria-label="Frequently asked questions and customer support"
      >

        {/* SUPPORT CARD */}
        <aside className="tw-faq-support-card">

          <div className="tw-faq-support-icon">
            <FiHeadphones />
          </div>

          <span className="tw-faq-eyebrow">
            PERSONAL ASSISTANCE
          </span>

          <h2>
            Need Further
            <br />
            Assistance?
          </h2>

          <span className="tw-faq-gold-rule" />

          <p>
            Our customer support team is always
            here to help you with product, order
            or service queries.
          </p>

          <a
            className="tw-faq-contact-line"
            href="tel:+919886048525"
          >
            <FiPhone />
            <span>+91 98860 48525</span>
          </a>

          <a
            className="tw-faq-contact-line"
            href="mailto:tesorworld@gmail.com"
          >
            <FiMail />
            <span>tesorworld@gmail.com</span>
          </a>

          <Link
            to="/contact"
            className="tw-faq-support-button"
          >
            Contact Customer Support
            <FiArrowRight />
          </Link>

          <div
            className="tw-faq-support-decoration"
            aria-hidden="true"
          >
            ✳
          </div>
        </aside>

        {/* FAQ ACCORDION */}
        <div className="tw-faq-list-wrap">

          <div className="tw-faq-list-heading">
            <span className="tw-faq-eyebrow">
              A LITTLE CLARITY
            </span>

            <h2>How can we help you?</h2>

            <p>
              Explore answers to the questions
              we hear most often.
            </p>
          </div>

          <div className="tw-faq-list">

            {faqItems.map((item, index) => {
              const isOpen = activeIndex === index;
              const answerId = `faq-answer-${index}`;

              return (
                <article
                  className={`tw-faq-item ${
                    isOpen ? "is-open" : ""
                  }`}
                  key={item.question}
                >

                  <button
                    className="tw-faq-question"
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => toggleFAQ(index)}
                  >
                    <span className="tw-faq-number">
                      {String(index + 1).padStart(2, "0")}.
                    </span>

                    <span className="tw-faq-question-text">
                      {item.question}
                    </span>

                    <span className="tw-faq-chevron">
                      <FiChevronDown />
                    </span>
                  </button>

                  <div
                    className="tw-faq-answer"
                    id={answerId}
                    hidden={!isOpen}
                  >
                    <p>{item.answer}</p>
                  </div>

                </article>
              );
            })}

          </div>

          <div className="tw-faq-bottom-note">
            <span>Still have a question?</span>

            <Link to="/contact">
              Talk to our team
              <FiArrowRight />
            </Link>
          </div>

        </div>
      </section>
    </main>
  );
}
