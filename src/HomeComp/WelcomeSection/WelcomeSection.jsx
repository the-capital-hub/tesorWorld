
import React from "react";
import {
  FiArrowRight,
  FiSun,
  FiAward,
  FiHome,
} from "react-icons/fi";

import "./WelcomeSection.css";

const highlights = [
  {
    icon: <FiSun />,
    title: "Timeless Design",
    description: "A perfect blend of tradition and contemporary style",
  },
  {
    icon: <FiAward />,
    title: "Exquisite Craftsmanship",
    description: "Meticulous details and lasting quality",
  },
  {
    icon: <FiHome />,
    title: "A Home for Every Lifestyle",
    description: "Curated collections to suit every space and personality",
  },
];

const WelcomeSection = () => {
  return (
    <section className="tw-welcome">

      {/* Decorative botanical details */}
      <div className="tw-welcome-botanical tw-botanical-top" />
      <div className="tw-welcome-botanical tw-botanical-bottom" />

      <div className="tw-welcome-container">

        {/* Main content */}
        <div className="tw-welcome-main">

          {/* Left content */}
          <div className="tw-welcome-content">

            <span className="tw-welcome-eyebrow">
              WELCOME TO TESOR WORLD
            </span>

            <div className="tw-welcome-ornament">
              <span />
              <i>✧</i>
              <span />
            </div>

            <h2>
              Where Beautiful
              <span>Homes Begin</span>
            </h2>

            <p>
              Every home has a unique story, and at Tesor World,
              we believe the right décor helps bring that story
              to life. Discover thoughtfully selected home décor
              and furnishings that combine traditional
              craftsmanship, modern designs and timeless
              accessories to create spaces that feel truly yours.
            </p>

            <p className="tw-welcome-second-text">
              Whether you are designing a new home, renovating
              your space or simply refreshing your interiors,
              explore collections that bring beauty, comfort
              and personality into everyday living.
            </p>

            <a href="/about" className="tw-welcome-button">
              DISCOVER OUR STORY
              <FiArrowRight />
            </a>

          </div>

          {/* Right image */}
          <div className="tw-welcome-visual">

            <div className="tw-welcome-image-frame">
              <img
                src="/images/home/image1.png"
                alt="Elegant luxury living room with premium home décor"
                loading="lazy"
              />
            </div>

            <div className="tw-welcome-image-accent" />

            <div className="tw-welcome-image-caption">
              <span>THE ART OF LIVING</span>
              <span>TESOR WORLD</span>
            </div>

          </div>

        </div>

        {/* Highlight features */}
        <div className="tw-welcome-highlights">
          {highlights.map((item, index) => (
            <div className="tw-welcome-highlight" key={item.title}>

              <div className="tw-welcome-highlight-icon">
                {item.icon}
              </div>

              <div className="tw-welcome-highlight-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Decorative bottom wave */}
      <div className="tw-welcome-bottom">
        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 22 C300 55 550 78 850 67 C1120 57 1300 42 1440 5 L1440 100 L0 100 Z"
            fill="#21140e"
          />
          <path
            d="M0 22 C300 55 550 78 850 67 C1120 57 1300 42 1440 5"
            fill="none"
            stroke="#c49a45"
            strokeWidth="3"
          />
        </svg>
      </div>

    </section>
  );
};

export default WelcomeSection;
