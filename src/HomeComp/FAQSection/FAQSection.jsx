
import React, { useState } from "react";
import {
  FiPlus,
  FiMinus,
  FiMessageSquare,
  FiArrowRight,
  FiBox,
  FiTruck,
  FiShoppingCart,
  FiUsers,
  FiHome,
  FiPenTool,
} from "react-icons/fi";

import "./FAQSection.css";

const faqData = [
  {
    question: "What is Tesor World?",
    answer:
      "Tesor World is a premium home and décor brand that brings together beautiful, high quality and thoughtfully curated products to help you create elegant, comfortable and inspiring living spaces.",
    icon: <FiBox />,
  },
  {
    question: "What types of products can I purchase?",
    answer:
      "You can explore a wide range of home décor, furniture, brass collections, home mandirs, garden décor, wall décor, fragrances, curtains, tableware, wallpapers, paintings, wooden flooring and mattresses.",
    icon: <FiHome />,
  },
  {
    question: "Do you offer customised products?",
    answer:
      "Yes, selected products can be customised according to your requirements. Contact our team with your ideas and preferences to discuss the available customisation options.",
    icon: <FiPenTool />,
  },
  {
    question: "Do you deliver products across India?",
    answer:
      "Yes, we offer delivery across India. International shipping may also be available depending on the product and destination. Please contact our team to confirm delivery availability.",
    icon: <FiTruck />,
  },
  {
    question: "How can I place an order?",
    answer:
      "Browse our collections and choose the products you love. You can contact our team through WhatsApp or email to enquire about product availability, details and placing your order.",
    icon: <FiShoppingCart />,
  },
  {
    question: "How long does delivery take?",
    answer:
      "Ready products generally take around 3 to 4 working days for dispatch. Customised products may require approximately 5 to 7 weeks for making and dispatch. Actual timelines can vary depending on the product.",
    icon: <FiBox />,
  },
  {
    question: "Can interior designers and architects purchase in bulk?",
    answer:
      "Absolutely. We welcome bulk enquiries from interior designers, architects and other professionals. Contact our team to discuss your project requirements and product selection.",
    icon: <FiUsers />,
  },
];

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const handleContact = () => {
    window.open(
      "https://wa.me/919886048525?text=Hello%20Tesor%20World%2C%20I%20have%20a%20question.",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="faq-section">
      <div className="faq-container">

        {/* LEFT CONTENT */}
        <div className="faq-left">

          <div className="faq-brand">
            <span className="faq-brand-line"></span>
            <div className="faq-brand-logo">
              <span className="faq-brand-symbol">✧</span>
              <span>TESOR WORLD</span>
            </div>
            <span className="faq-brand-line"></span>
          </div>

          <div className="faq-heading-area">
            <span className="faq-label">FAQ</span>

            <h2>
              Frequently Asked
              <span>Questions</span>
            </h2>

            <p>
              Find answers to common questions about our products,
              services, orders and more.
            </p>
          </div>

          <button
            className="faq-contact-card"
            onClick={handleContact}
            type="button"
          >
            <span className="faq-contact-icon">
              <FiMessageSquare />
            </span>

            <span className="faq-contact-text">
              <strong>Still Have a Question?</strong>
              <small>We are here to help you.</small>
            </span>

            <span className="faq-contact-arrow">
              <FiArrowRight />
            </span>
          </button>

        </div>

        {/* RIGHT FAQ ACCORDION */}
        <div className="faq-right">

          <div className="faq-list">
            {faqData.map((faq, index) => {
              const isActive = activeIndex === index;

              return (
                <div
                  className={`faq-item ${isActive ? "active" : ""}`}
                  key={faq.question}
                >
                  <button
                    className="faq-question"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isActive}
                    type="button"
                  >
                    <span className="faq-question-icon">
                      {faq.icon}
                    </span>

                    <span className="faq-question-text">
                      {faq.question}
                    </span>

                    <span className="faq-toggle">
                      {isActive ? <FiMinus /> : <FiPlus />}
                    </span>
                  </button>

                  <div
                    className={`faq-answer-wrapper ${
                      isActive ? "show" : ""
                    }`}
                  >
                    <div className="faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

export default FAQSection;
