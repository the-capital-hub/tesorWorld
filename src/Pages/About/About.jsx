
import React, { useEffect, useRef } from "react";
import {
  FiArrowRight,
  FiHeart,
  FiAward,
  FiHome,
  FiUsers,
} from "react-icons/fi";

import "./About.css";

const values = [
  {
    icon: <FiHeart />,
    title: "Thoughtful Curation",
    description:
      "A refined selection that blends beauty, authenticity and function.",
  },
  {
    icon: <FiAward />,
    title: "Quality & Craftsmanship",
    description:
      "Products that celebrate skilled artistry, heritage and lasting quality.",
  },
  {
    icon: <FiHome />,
    title: "Inspired Living",
    description:
      "Ideas and collections that bring warmth, character and style to your spaces.",
  },
  {
    icon: <FiUsers />,
    title: "Meaningful Relationships",
    description:
      "A trusted partner for homeowners, designers and architects alike.",
  },
];

const About = () => {
  const pageRef = useRef(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const animatedElements = root.querySelectorAll("[data-reveal]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: "0px 0px -45px 0px",
      }
    );

    animatedElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const scrollToStory = () => {
    document.getElementById("about-story")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  const goToShop = () => {
    window.location.href = "/shop";
  };

  return (
    <main className="about-page" ref={pageRef}>

      {/* HERO SECTION */}
      <section className="about-hero">

        <div className="about-hero-image">
          <img
            src="/images/about/about-hero.webp"
            alt="Elegant Tesor World luxury home interior"
            fetchPriority="high"
          />
        </div>

        <div className="about-hero-overlay"></div>

        <div className="about-hero-content">
          <span className="about-eyebrow light-eyebrow">
            <span></span>
            ABOUT US
            <span></span>
          </span>

          <h1>
            Our <em>Story</em>
          </h1>

          <h2>
            Crafting Spaces with
            <br />
            Purpose and Personality
          </h2>

          <p>
            Tesor World is more than a home décor brand.
            It is a curation of art, craftsmanship and
            contemporary design for inspired living.
          </p>

          <button
            className="about-outline-button"
            onClick={scrollToStory}
          >
            Discover Our Journey
            <FiArrowRight />
          </button>
        </div>

        <div className="about-hero-index">
          <span>01</span>
          <span className="about-index-line"></span>
          <span>OUR STORY</span>
        </div>

      </section>


      {/* BRAND STORY SECTION */}
      <section className="about-story" id="about-story">

        <div className="about-story-gallery" data-reveal="left">

          <div className="about-story-main-image">
            <img
              src="/images/about/about-story-main.webp"
              alt="Traditional brass decorative sculpture"
              loading="lazy"
            />
          </div>

          <div className="about-story-side-images">
            <div className="about-story-small-image">
              <img
                src="/images/about/about-story-lotus.webp"
                alt="Decorative brass lotus bowl"
                loading="lazy"
              />
            </div>

            <div className="about-story-small-image">
              <img
                src="/images/about/about-story-cushion.webp"
                alt="Luxury embroidered furnishing cushion"
                loading="lazy"
              />
            </div>
          </div>

          <span className="about-gallery-caption">
            DETAILS THAT MAKE A HOME
          </span>

        </div>

        <div className="about-story-content" data-reveal="right">

          <span className="about-eyebrow">
            THE TESOR WORLD
            <span></span>
          </span>

          <h2>
            A Brand Rooted in
            <em>Art, Culture and Home</em>
          </h2>

          <p>
            Tesor World is a destination for thoughtfully
            curated home décor, furniture and furnishing
            solutions. We believe that a beautiful home
            is created through the perfect combination
            of design, comfort, craftsmanship and
            personal expression.
          </p>

          <p>
            Our collection brings together traditional
            craftsmanship, modern designs and timeless
            home accessories to complement different
            interior styles.
          </p>

          <div className="about-story-line"></div>

          <span className="about-story-signature">
            Transform Your Space, Express Your Style.
          </span>

        </div>

      </section>


      {/* PHILOSOPHY SECTION */}
      <section className="about-philosophy">

        <div className="about-philosophy-image">
          <img
            src="/images/about/about-philosophy.webp"
            alt="Artisan carefully crafting decorative brass work"
            loading="lazy"
          />
        </div>

        <div className="about-philosophy-shade"></div>

        <div
          className="about-philosophy-content"
          data-reveal="right"
        >
          <span className="about-eyebrow light-eyebrow">
            OUR PHILOSOPHY
            <span></span>
          </span>

          <h2>
            Designs that
            <em>Tell a Story</em>
          </h2>

          <p>
            At Tesor World, we believe that home décor
            is more than just decoration. It is about
            creating an environment that reflects your
            personality and makes everyday living more
            enjoyable.
          </p>

          <p>
            We bring together traditional craftsmanship,
            contemporary aesthetics and thoughtfully
            selected products to help create spaces
            that feel personal, elegant and inspiring.
          </p>

          <div className="about-philosophy-bottom">
            <span></span>
            <small>BEAUTY IN EVERY DETAIL</small>
          </div>
        </div>

      </section>


      {/* VALUES SECTION */}
      <section className="about-values">

        <div className="about-values-heading" data-reveal="up">
          <span className="about-eyebrow">
            OUR VALUES
          </span>

          <h2>
            What <em>Drives Us</em>
          </h2>
        </div>

        <div className="about-values-list">
          {values.map((value, index) => (
            <article
              className="about-value-item"
              data-reveal="up"
              style={{ "--reveal-delay": `${index * 120}ms` }}
              key={value.title}
            >
              <div className="about-value-icon">
                {value.icon}
              </div>

              <h3>{value.title}</h3>

              <p>{value.description}</p>

              <span className="about-value-number">
                0{index + 1}
              </span>
            </article>
          ))}
        </div>

      </section>


      {/* FINAL CTA SECTION */}
      <section className="about-cta">

        <div className="about-cta-image">
          <img
            src="/images/about/about-cta.webp"
            alt="Luxury home décor and elegant brass accessories"
            loading="lazy"
          />
        </div>

        <div className="about-cta-overlay"></div>

        <div className="about-cta-content" data-reveal="left">

          <span className="about-eyebrow light-eyebrow">
            THE TESOR WORLD COLLECTION
          </span>

          <h2>
            Bring Your
            <em>Vision Home</em>
          </h2>

          <p>
            Explore our curated collections and create
            a space that is distinctly yours.
          </p>

          <button
            className="about-gold-button"
            onClick={goToShop}
          >
            Shop Our Collections
            <FiArrowRight />
          </button>

        </div>

        <div className="about-cta-footer">
          TESOR WORLD <span>·</span> INSPIRED LIVING
        </div>

      </section>

    </main>
  );
};

export default About;
