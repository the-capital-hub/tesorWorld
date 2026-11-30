
import React from "react";
import {
  
  FiCompass,
  FiBriefcase,
  FiArrowRight,
  FiHome,
} from "react-icons/fi";

import "./ProfessionalsSection.css";

const professionals = [
  {
    id: 1,
    title: "Interior Designers",
    icon: <FiHome />,
  },
  {
    id: 2,
    title: "Architects",
    icon: <FiCompass />,
  },
  {
    id: 3,
    title: "Contractors",
    icon: <FiBriefcase />,
  },
];

const ProfessionalsSection = () => {
  const handlePartnerClick = () => {
    const phoneNumber = "919886048525";

    const message =
      "Hello Tesor World, I am interested in partnering with you for my interior design project. Please share more details.";

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="tw-professionals">

      {/* Left image */}
      <div className="tw-professionals-visual">

        <img
          src="/images/home/professionals-interior.png"
          alt="Luxury interior design workspace with material samples"
          loading="lazy"
        />

        <div className="tw-professionals-image-overlay" />

        <div className="tw-professionals-image-caption">
          <span>DESIGN. CREATE. INSPIRE.</span>
          <h3>Every Space Has a Story.</h3>
        </div>

      </div>

      {/* Right content */}
      <div className="tw-professionals-content">

        <div className="tw-professionals-decoration">
          <span />
          TESOR WORLD
          <span />
        </div>

        <div className="tw-professionals-brand-icon">
          <span>✧</span>
        </div>

        <div className="tw-professionals-heading">

          <span className="tw-professionals-eyebrow">
            YOUR CREATIVE PARTNER
          </span>

          <h2>
            Your Trusted Décor Partner for
            <span> Every Design Project</span>
          </h2>

          <p>
            A reliable décor and furnishing partner for residential,
            commercial and hospitality projects. Discover a versatile
            range, consistent quality and personalised support for
            your design vision.
          </p>

        </div>

        {/* Professional categories */}
        <div className="tw-professionals-list">

          {professionals.map((item) => (
            <div
              className="tw-professional-card"
              key={item.id}
            >

              <div className="tw-professional-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

            </div>
          ))}

        </div>

        {/* CTA */}
        <button
          type="button"
          className="tw-professionals-cta"
          onClick={handlePartnerClick}
        >
          Partner With Tesor World
          <FiArrowRight />
        </button>

        <div className="tw-professionals-footer">
          <span />
          CREATING BEAUTIFUL SPACES TOGETHER
          <span />
        </div>

      </div>

    </section>
  );
};

export default ProfessionalsSection;
