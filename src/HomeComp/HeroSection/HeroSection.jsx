
import React, { useEffect, useState } from "react";
import {
  FiArrowRight,
  FiChevronLeft,
  FiChevronRight,
  FiPlay,
  FiStar,
  FiAward,
  FiTruck,
  FiTool,
} from "react-icons/fi";

import "./HeroSection.css";

const slides = [
  {
    eyebrow: "THE ART OF BEAUTIFUL LIVING",
    title: "Elevate Your Home.",
    highlight: "Enrich Your Lifestyle.",
    description:
      "Discover an exclusive collection of premium home décor, elegant furniture, artistic wall accents and beautiful furnishings at Tesor World. From timeless traditional designs to contemporary styles, find everything you need to transform your house into a beautiful home.",
    image: "/images/home/image1.png",
    alt: "Luxury living room with elegant furniture",
  },
  {
    eyebrow: "TIMELESS BEAUTY. ROYAL DETAILS.",
    title: "Bring Home Royal.",
    highlight: "Celebrate Tradition.",
    description:
      "Discover beautiful home mandirs, brass accents and traditional décor pieces that bring warmth, elegance and timeless character to your home.",
    image: "/images/home/image2.png",
    alt: "Traditional Indian wooden mandir and brass collection",
  },
  {
    eyebrow: "DESIGNED FOR BEAUTIFUL LIVING",
    title: "Make Every Corner.",
    highlight: "Beautifully Yours.",
    description:
      "Explore elegant furniture, artistic wall accents and beautiful furnishings. Find the perfect details to create a home that reflects your personality and lifestyle.",
    image: "/images/home/image3.png",
    alt: "Elegant furniture and contemporary home décor",
  },
];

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
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveSlide(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5500);

    return () => clearInterval(interval);
  }, []);

  const currentSlide = slides[activeSlide];

  return (
    <section className="tesor-hero">

      {/* Full width background carousel */}
      <div className="tesor-hero-images">
        {slides.map((slide, index) => (
          <div
            key={slide.image}
            className={`tesor-hero-image ${
              activeSlide === index ? "active" : ""
            }`}
            style={{
              backgroundImage: `url("${slide.image}")`,
            }}
            role="img"
            aria-label={slide.alt}
          />
        ))}
      </div>

      {/* Cinematic overlay */}
      <div className="tesor-hero-overlay" />

      {/* Decorative texture */}
      <div className="tesor-hero-decoration" />

      {/* Content */}
      <div className="tesor-hero-container">
        <div className="tesor-hero-content" key={activeSlide}>

          <span className="tesor-hero-eyebrow">
            {currentSlide.eyebrow}
          </span>

          <div className="tesor-ornament">
            <span />
            <i>✧</i>
            <span />
          </div>

          <h1>
            {currentSlide.title}
            <span>{currentSlide.highlight}</span>
          </h1>

          <p>{currentSlide.description}</p>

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

      {/* Navigation arrows */}
      <button
        className="tesor-carousel-arrow tesor-carousel-prev"
        onClick={prevSlide}
        aria-label="Previous slide"
      >
        <FiChevronLeft />
      </button>

      <button
        className="tesor-carousel-arrow tesor-carousel-next"
        onClick={nextSlide}
        aria-label="Next slide"
      >
        <FiChevronRight />
      </button>

      {/* Slide indicators */}
      <div className="tesor-carousel-indicators">
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            onClick={() => setActiveSlide(index)}
            className={`tesor-indicator ${
              activeSlide === index ? "active" : ""
            }`}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={activeSlide === index ? "true" : undefined}
          />
        ))}
      </div>

      {/* Feature strip */}
      <div className="tesor-feature-strip">
        {features.map((feature) => (
          <div className="tesor-feature-item" key={feature.title}>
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
