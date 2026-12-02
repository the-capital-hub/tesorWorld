
import React, { useState } from "react";
import {
  FiArrowRight,
  FiCheck,
  FiChevronDown,
  FiCreditCard,
  FiGift,
  FiHeart,
  FiMail,
  FiPackage,
  FiSend,
  FiShoppingBag,
  FiUser,
  FiX,
} from "react-icons/fi";

import "./GiftCards.css";

const giftAmounts = [1000, 2500, 5000, 10000];

const giftDesigns = [
  {
    id: 1,
    name: "Royal Chocolate",
    image: "/images/gift-cards/designs/gift-design-1.webp",
    theme: "royal",
  },
  {
    id: 2,
    name: "Ivory Elegance",
    image: "/images/gift-cards/designs/gift-design-2.webp",
    theme: "ivory",
  },
  {
    id: 3,
    name: "Burgundy Romance",
    image: "/images/gift-cards/designs/gift-design-3.webp",
    theme: "burgundy",
  },
  {
    id: 4,
    name: "Emerald Luxe",
    image: "/images/gift-cards/designs/gift-design-4.webp",
    theme: "emerald",
  },
];

const steps = [
  {
    title: "Choose",
    description: "Select a gift card value and design.",
    icon: <FiCreditCard />,
  },
  {
    title: "Personalise",
    description: "Add recipient details and a message.",
    icon: <FiUser />,
  },
  {
    title: "Pay",
    description: "Complete your purchase through secure payment.",
    icon: <FiShoppingBag />,
  },
  {
    title: "Send",
    description: "The gift card is delivered to the recipient.",
    icon: <FiSend />,
  },
];

const faqs = [
  {
    question: "How will the gift card be delivered?",
    answer:
      "Gift card delivery method will be confirmed during checkout. Digital delivery can be enabled once the gift card system is configured.",
  },
  {
    question: "Does the gift card have an expiry date?",
    answer:
      "The validity period will be displayed with the gift card after TESOR WORLD confirms its official gift card policy.",
  },
  {
    question: "Can I use the gift card for any product?",
    answer:
      "Eligible products and collections will depend on the final redemption policy of TESOR WORLD.",
  },
  {
    question: "Can I customise the gift card design?",
    answer:
      "You can select from the available designs on this page and add a personal message for the recipient.",
  },
];

const formatPrice = (amount) =>
  `₹${amount.toLocaleString("en-IN")}`;

const GiftCards = () => {
  const [selectedAmount, setSelectedAmount] = useState(5000);
  const [selectedDesign, setSelectedDesign] = useState(1);
  const [recipient, setRecipient] = useState("");
  const [message, setMessage] = useState("");
  const [openFaq, setOpenFaq] = useState(0);

  const activeDesign = giftDesigns.find(
    (design) => design.id === selectedDesign
  );

  const scrollToPersonalise = () => {
    document.getElementById("gift-personalise")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  const handlePurchase = () => {
    if (!recipient.trim()) {
      alert("Please enter the recipient's name.");
      document.getElementById("gift-recipient")?.focus();
      return;
    }

    alert(
      `Your gift card selection is ready!\n\nAmount: ${formatPrice(
        selectedAmount
      )}\nDesign: ${activeDesign.name}\nRecipient: ${recipient}\n\nPayment checkout will be available after payment integration.`
    );
  };

  return (
    <main className="tw-gift-page">

      {/* HERO */}
      <section className="tw-gift-hero">
        <div className="tw-gift-hero-image" />

        <div className="tw-gift-hero-content">
          <span className="tw-gift-eyebrow">
            <span />
            TESOR GIFT CARDS
            <span />
          </span>

          <h1>
            The Art of
            <br />
            Thoughtful Gifting
          </h1>

          <p>
            A perfect gift for homes, spaces and the people
            who appreciate timeless design and fine living.
          </p>

          <div className="tw-gift-hero-actions">
            <button
              type="button"
              onClick={scrollToPersonalise}
              className="tw-gift-primary-btn"
            >
              Buy a Gift Card
              <FiArrowRight />
            </button>

            <button
              type="button"
              onClick={() =>
                document.getElementById("gift-how-it-works")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className="tw-gift-outline-btn"
            >
              How It Works
            </button>
          </div>
        </div>
      </section>

      {/* GIFT CARD VALUE */}
      <section className="tw-gift-values tw-gift-section">
        <div className="tw-gift-section-heading">
          <span />
          <h2>Choose a Gift Card Value</h2>
          <span />
          <p>Flexible options for every occasion</p>
        </div>

        <div className="tw-gift-value-grid">
          {giftAmounts.map((amount) => (
            <button
              type="button"
              key={amount}
              onClick={() => setSelectedAmount(amount)}
              className={`tw-gift-value-card ${
                selectedAmount === amount ? "active" : ""
              }`}
              aria-pressed={selectedAmount === amount}
            >
              {amount === 5000 && (
                <span className="tw-gift-popular">MOST POPULAR</span>
              )}

              <strong>{formatPrice(amount)}</strong>
              <span>Gift Card</span>
              {selectedAmount === amount && (
                <span className="tw-gift-selected-check">
                  <FiCheck />
                </span>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* DESIGN SELECTOR */}
      <section className="tw-gift-designs tw-gift-section">
        <div className="tw-gift-section-heading">
          <span />
          <h2>Choose Your Design</h2>
          <span />
          <p>Pick a style that matches your occasion</p>
        </div>

        <div className="tw-gift-design-grid">
          {giftDesigns.map((design) => (
            <button
              type="button"
              key={design.id}
              onClick={() => setSelectedDesign(design.id)}
              className={`tw-gift-design-card ${
                selectedDesign === design.id ? "active" : ""
              }`}
              aria-label={`Choose ${design.name} design`}
              aria-pressed={selectedDesign === design.id}
            >
              <img src={design.image} alt={design.name} />

              {selectedDesign === design.id && (
                <span className="tw-gift-design-check">
                  <FiCheck />
                </span>
              )}
            </button>
          ))}
        </div>

        <p className="tw-gift-design-name">
          Selected: <strong>{activeDesign.name}</strong>
        </p>
      </section>

      {/* PERSONALISATION */}
      <section
        className="tw-gift-personalise"
        id="gift-personalise"
      >
        <div className="tw-gift-box-image">
          <img
            src="/images/gift-cards/gift-box.webp"
            alt="TESOR WORLD premium gift box"
            loading="lazy"
          />
          <div className="tw-gift-image-caption">
            <FiGift />
            <span>A Gift Worth Remembering</span>
          </div>
        </div>

        <div className="tw-gift-personalise-content">
          <span className="tw-gift-eyebrow">
            MAKE IT PERSONAL
          </span>

          <h2>Personalise Your Gift</h2>

          <p>
            Add a personal touch with a name and a special message.
          </p>

          <div className="tw-gift-input-group">
            <label htmlFor="gift-recipient">
              Recipient's Name <span>*</span>
            </label>

            <div className="tw-gift-input-wrap">
              <FiUser />
              <input
                id="gift-recipient"
                type="text"
                maxLength="60"
                value={recipient}
                onChange={(event) => setRecipient(event.target.value)}
                placeholder="Enter recipient's name"
              />
            </div>
          </div>

          <div className="tw-gift-input-group">
            <label htmlFor="gift-message">
              Personal Message <small>(Optional)</small>
            </label>

            <textarea
              id="gift-message"
              maxLength="200"
              rows="4"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Write your message here..."
            />

            <div className="tw-gift-character-count">
              {message.length} / 200
            </div>
          </div>

          <div className="tw-gift-preview">
            <span>YOUR GIFT CARD SELECTION</span>

            <div className="tw-gift-preview-card">
              <img src={activeDesign.image} alt={activeDesign.name} />

              <div className="tw-gift-preview-overlay">
                <span>TESOR WORLD</span>
                <strong>{formatPrice(selectedAmount)}</strong>
                <small>Gift Card</small>
                {recipient && <p>For {recipient}</p>}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handlePurchase}
            className="tw-gift-primary-btn tw-gift-purchase-btn"
          >
            Continue to Purchase
            <FiArrowRight />
          </button>

          <p className="tw-gift-payment-note">
            <FiCheck />
            Your selection will be ready for checkout
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        className="tw-gift-how tw-gift-section"
        id="gift-how-it-works"
      >
        <div className="tw-gift-section-heading">
          <span />
          <h2>How It Works</h2>
          <span />
          <p>A simple and seamless gifting experience</p>
        </div>

        <div className="tw-gift-steps">
          {steps.map((step, index) => (
            <React.Fragment key={step.title}>
              <article className="tw-gift-step">
                <div className="tw-gift-step-icon">
                  {step.icon}
                </div>

                <span className="tw-gift-step-number">
                  0{index + 1}
                </span>

                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>

              {index !== steps.length - 1 && (
                <div className="tw-gift-step-arrow">
                  <FiArrowRight />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* BENEFITS */}
      <section className="tw-gift-benefits">
        <div className="tw-gift-benefits-content">
          <span className="tw-gift-eyebrow">
            THE TESOR EXPERIENCE
          </span>

          <h2>Why Choose a TESOR Gift Card?</h2>

          <ul>
            <li>
              <FiCheck />
              A thoughtful gift for every occasion
            </li>
            <li>
              <FiCheck />
              Explore beautifully curated collections
            </li>
            <li>
              <FiCheck />
              Personalised gifting experience
            </li>
            <li>
              <FiCheck />
              Flexible value options
            </li>
            <li>
              <FiCheck />
              Elegant and premium designs
            </li>
          </ul>
        </div>

        <div className="tw-gift-benefits-image">
          <img
            src="/images/gift-cards/gift-lifestyle.webp"
            alt="Elegant TESOR WORLD home interior"
            loading="lazy"
          />
        </div>
      </section>

      {/* FAQ */}
      <section className="tw-gift-faq tw-gift-section">
        <div className="tw-gift-section-heading">
          <span />
          <h2>Frequently Asked Questions</h2>
          <span />
        </div>

        <div className="tw-gift-faq-grid">
          {faqs.map((faq, index) => (
            <article
              className={`tw-gift-faq-item ${
                openFaq === index ? "open" : ""
              }`}
              key={faq.question}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenFaq(openFaq === index ? -1 : index)
                }
                aria-expanded={openFaq === index}
              >
                <span>{faq.question}</span>
                <FiChevronDown />
              </button>

              {openFaq === index && (
                <div className="tw-gift-faq-answer">
                  {faq.answer}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="tw-gift-final-cta">
        <div className="tw-gift-final-content">
          <span className="tw-gift-eyebrow">
            A LITTLE LUXURY, A LOT OF LOVE
          </span>

          <h2>Ready to Gift Something Timeless?</h2>

          <p>
            Share the joy of beautiful spaces with a TESOR Gift Card.
          </p>

          <button
            type="button"
            className="tw-gift-final-btn"
            onClick={scrollToPersonalise}
          >
            Buy a Gift Card
            <FiArrowRight />
          </button>
        </div>
      </section>

    </main>
  );
};

export default GiftCards;
