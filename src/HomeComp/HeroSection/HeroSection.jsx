
import React from "react";
import {
  FiArrowRight,
  FiPlay,
  FiStar,
  FiAward,
  FiTruck,
  FiTool,
} from "react-icons/fi";

import "./HeroSection.css";

const features = [
  {
    icon: <FiStar />,
    title: "Curated Collections",
    description: "Thoughtfully Selected for Your Home",
  },
  {
    icon: <FiAward />,
    title: "Quality & Craftsmanship",
    description: "Designs You Can Trust",
  },
  {
    icon: <FiTruck />,
    title: "Pan India Delivery",
    description: "Safe and Reliable Shipping",
  },
  {
    icon: <FiTool />,
    title: "Customisation Support",
    description: "Personalised to Your Requirements",
  },
];

const HeroSection = () => {
  return (
    <section className="tesor-hero">

      {/* Cinematic Background Video */}
      <div className="tesor-hero-video">
        <video
          className="tesor-background-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/home/image1.png"
          aria-hidden="true"
        >
          <source
            src="/videos/video2.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      {/* Cinematic Overlay */}
      <div className="tesor-hero-overlay" />

      {/* Decorative Background */}
      <div className="tesor-hero-decoration" />

      {/* Hero Content */}
      <div className="tesor-hero-container">

        <div className="tesor-hero-content">

          <span className="tesor-hero-eyebrow">
            THE ART OF BEAUTIFUL LIVING
          </span>

          <div className="tesor-ornament">
            <span />
            <i>✧</i>
            <span />
          </div>

          <h1>
            Elevate Your Home.
            <span>Enrich Your Lifestyle.</span>
          </h1>

          <p>
            Discover an exclusive collection of premium home décor,
            elegant furniture, artistic wall accents and beautiful
            furnishings at Tesor World. From timeless traditional
            designs to contemporary styles, find everything you need
            to transform your house into a beautiful home.
          </p>

          <div className="tesor-hero-actions">

            <a href="/shop" className="tesor-btn-primary">
              EXPLORE COLLECTION
              <FiArrowRight />
            </a>

            <a href="/shop" className="tesor-btn-secondary">
              SHOP NOW
            </a>

          </div>

          <a href="/about" className="tesor-story-link">

            <span className="tesor-play-icon">
              <FiPlay />
            </span>

            <span>Discover Tesor World</span>

          </a>

        </div>

      </div>

      {/* Feature Strip */}
      <div className="tesor-feature-strip">

        {features.map((feature) => (
          <div
            className="tesor-feature-item"
            key={feature.title}
          >

            <div className="tesor-feature-icon">
              {feature.icon}
            </div>

            <div className="tesor-feature-info">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
};

export default HeroSection;
