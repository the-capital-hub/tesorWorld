
import { useState } from "react";

import {
  FiArrowRight,
  FiMapPin,
  FiPhone,
  FiMail,
  FiInstagram,
  FiFacebook,
  FiYoutube,
  FiLinkedin,
  FiArrowUpRight,
} from "react-icons/fi";

import { FaPinterestP } from "react-icons/fa";

import toast from "react-hot-toast";
import { Link } from "react-router-dom";

import "./Footer.css";

/* =========================================
   EXPLORE LINKS
========================================= */

const exploreLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Our Story", path: "/our-story" },
  { name: "Shop Now", path: "/shop" },
  { name: "Gift Cards", path: "/gift-cards" },
  { name: "Blogs", path: "/blogs" },
  { name: "Contact Us", path: "/contact" },
];

/* =========================================
   SHOP CATEGORIES
========================================= */

const shopCategories = [
  { name: "Home Mandirs", path: "/shop/mandir" },
  { name: "Brass Collection", path: "/shop/brass" },
  { name: "Sofa", path: "/shop/sofa" },
  { name: "Garden Décor", path: "/shop/garden" },
  { name: "Wall Décor", path: "/shop/wall-decor" },
  { name: "Home Fragrances", path: "/shop/home-fragrances" },
  { name: "Curtains & Blinds", path: "/shop/curtains-blinds" },
  { name: "Furniture", path: "/shop/furniture" },
  { name: "Tableware", path: "/shop/tableware" },
  { name: "Wallpapers", path: "/shop/wallpaper" },
  { name: "Paintings", path: "/shop/paintings" },
  { name: "Wooden Flooring", path: "/shop/wooden-flooring" },
  { name: "Mattresses", path: "/shop/mattress" },
];

/* =========================================
   CUSTOMER SUPPORT
========================================= */

const supportLinks = [
  { name: "FAQs", path: "/faq" },
  { name: "Shipping & Delivery", path: "/shipping-policy" },
  { name: "Returns & Refunds", path: "/returns-policy" },
  { name: "Privacy Policy", path: "/privacy-policy" },
  { name: "Terms & Conditions", path: "/terms-conditions" },
  { name: "Customer Support", path: "/contact" },
];

/* =========================================
   FOOTER COMPONENT
========================================= */

function Footer() {
  const [email, setEmail] = useState("");

  /* Newsletter Subscription */

  const handleSubscribe = (e) => {
    e.preventDefault();

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      toast.error("Please enter your email address");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(trimmedEmail)) {
      toast.error("Please enter a valid email address");
      return;
    }

    // Frontend only: connect newsletter API later.
    toast.success("Thank you for subscribing!");

    setEmail("");
  };

  /* Social Media Links */

  const socialLinks = [
    {
      icon: <FiInstagram />,
      label: "Instagram",
    },
    {
      icon: <FiFacebook />,
      label: "Facebook",
    },
    {
      icon: <FiYoutube />,
      label: "YouTube",
    },
    {
      icon: <FaPinterestP />,
      label: "Pinterest",
    },
    {
      icon: <FiLinkedin />,
      label: "LinkedIn",
    },
  ];

  return (
    <footer className="tw-footer">

      {/* =====================================
          NEWSLETTER SECTION
      ===================================== */}

      <section className="tw-newsletter">

        <div className="tw-newsletter-container">

          <div className="tw-newsletter-content">

            <span className="tw-newsletter-label">
              THE TESOR JOURNAL
            </span>

            <h2>
              Stay Inspired with Tesor World
            </h2>

            <p>
              Subscribe to receive the latest home décor trends,
              new arrivals, styling ideas and exclusive updates.
            </p>

          </div>

          <form
            className="tw-newsletter-form"
            onSubmit={handleSubscribe}
          >

            <div className="tw-newsletter-input">

              <FiMail />

              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email address"
                autoComplete="email"
                required
              />

            </div>

            <button type="submit">
              Subscribe
              <FiArrowRight />
            </button>

          </form>

        </div>

      </section>

      {/* =====================================
          MAIN FOOTER
      ===================================== */}

      <div className="tw-footer-main">

        <div className="tw-footer-container">

          {/* BRAND COLUMN */}

          <div className="tw-footer-brand">

            <Link
              to="/"
              className="tw-footer-logo"
              aria-label="Tesor World Home"
            >

              <img
                src="/images/logo.png"
                alt="Tesor World"
              />

            </Link>

            <h3 className="tw-footer-tagline">
              Transform Your Space,
              <br />
              Express Your Style.
            </h3>

            <p className="tw-footer-description">
              Discover a thoughtfully curated collection of
              home décor, furniture, furnishings and lifestyle
              products designed to bring beauty and comfort
              into your home.
            </p>

            {/* Social Media */}

            <div className="tw-social-links">

              {socialLinks.map((social) => (

                <span
                  className="tw-social-icon"
                  key={social.label}
                  title={social.label}
                  aria-label={social.label}
                  role="img"
                >
                  {social.icon}
                </span>

              ))}

            </div>

          </div>

          {/* EXPLORE COLUMN */}

          <div className="tw-footer-column">

            <h3>Explore</h3>

            <div className="tw-footer-links">

              {exploreLinks.map((item) => (

                <Link
                  to={item.path}
                  key={item.name}
                >
                  {item.name}
                  <FiArrowUpRight />
                </Link>

              ))}

            </div>

          </div>

          {/* SHOP CATEGORIES COLUMN */}

          <div className="tw-footer-column tw-shop-column">

            <h3>Shop Categories</h3>

            <div className="tw-footer-links">

              {shopCategories.map((item) => (

                <Link
                  to={item.path}
                  key={item.name}
                >
                  {item.name}
                  <FiArrowUpRight />
                </Link>

              ))}

            </div>

          </div>

          {/* CUSTOMER SUPPORT COLUMN */}

          <div className="tw-footer-column">

            <h3>Customer Support</h3>

            <div className="tw-footer-links">

              {supportLinks.map((item) => (

                <Link
                  to={item.path}
                  key={item.name}
                >
                  {item.name}
                  <FiArrowUpRight />
                </Link>

              ))}

            </div>

          </div>

          {/* CONTACT COLUMN */}

          <div className="tw-footer-column tw-contact-column">

            <h3>Get in Touch</h3>

            {/* Location 1 */}

            <div className="tw-contact-item">

              <FiMapPin />

              <div>
                <strong>HSR Layout</strong>

                <span>#2612, 27th Main Road,</span>
                <span>1st Sector, Bengaluru</span>
                <span>Karnataka 560102</span>
              </div>

            </div>

            {/* Location 2 */}

            <div className="tw-contact-item">

              <FiMapPin />

              <div>
                <strong>HRBR Layout</strong>

                <span>No. 404, 2nd Floor, CMR Main Road,</span>
                <span>HRBR Layout, 2nd Block,</span>
                <span>Kalyan Nagar, Bengaluru 560043</span>
              </div>

            </div>

            {/* Phone */}

            <a
              href="tel:+919886048525"
              className="tw-contact-item"
            >
              <FiPhone />

              <span>
                +91 98860 48525
              </span>

            </a>

            {/* Email */}

            <a
              href="mailto:tesorworld@gmail.com"
              className="tw-contact-item"
            >
              <FiMail />

              <span>
                tesorworld@gmail.com
              </span>

            </a>

          </div>

        </div>

        {/* =====================================
            FOOTER BOTTOM
        ===================================== */}

        <div className="tw-footer-bottom">

          <p>
            © {new Date().getFullYear()} Tesor World.
            All Rights Reserved.
          </p>

          <span className="tw-bottom-tagline">
            Crafted with Elegance. Made for You.
          </span>

          <p className="tw-payment-note">
            Shop Beautiful. Live Beautiful.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
