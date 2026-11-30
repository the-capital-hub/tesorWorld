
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

const exploreLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Our Story", path: "/our-story" },
  { name: "Shop Now", path: "/shop" },
  { name: "Gift Cards", path: "/gift-cards" },
  { name: "Blogs", path: "/blogs" },
  { name: "Contact Us", path: "/contact" },
];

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
  { name: "Wallpapers", path: "/shop/wallpapers" },
  { name: "Paintings", path: "/shop/paintings" },
  { name: "Wooden Flooring", path: "/shop/wooden-flooring" },
  { name: "Mattresses", path: "/shop/mattresses" },
];

const supportLinks = [
  { name: "FAQs", path: "/faqs" },
  { name: "Shipping & Delivery", path: "/shipping-policy" },
  { name: "Returns & Refunds", path: "/returns-refunds" },
  { name: "Privacy Policy", path: "/privacy-policy" },
  { name: "Terms & Conditions", path: "/terms-conditions" },
  { name: "Customer Support", path: "/customer-support" },
];

function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error("Please enter your email address");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    // Frontend only: connect newsletter API later.
    toast.success("Thank you for subscribing!");
    setEmail("");
  };

  const socialLinks = [
    { icon: <FiInstagram />, label: "Instagram" },
    { icon: <FiFacebook />, label: "Facebook" },
    { icon: <FiYoutube />, label: "YouTube" },
    { icon: <FaPinterestP />, label: "Pinterest" },
    { icon: <FiLinkedin />, label: "LinkedIn" },
  ];

  return (
    <footer className="tw-footer">

      {/* Newsletter Section */}
      <section className="tw-newsletter">
        <div className="tw-newsletter-container">

          <div className="tw-newsletter-content">
            <span className="tw-newsletter-label">
              THE TESOR JOURNAL
            </span>

            <h2>Stay Inspired with Tesor World</h2>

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

      {/* Main Footer */}
      <div className="tw-footer-main">

        <div className="tw-footer-container">

          {/* Brand Column */}
          <div className="tw-footer-brand">

            <Link to="/" className="tw-footer-logo">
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

            <div className="tw-social-links">
              {socialLinks.map((social) => (
                <span
                  className="tw-social-icon"
                  key={social.label}
                  title={social.label}
                  aria-label={social.label}
                >
                  {social.icon}
                </span>
              ))}
            </div>

          </div>

          {/* Explore */}
          <div className="tw-footer-column">
            <h3>Explore</h3>

            <div className="tw-footer-links">
              {exploreLinks.map((item) => (
                <Link to={item.path} key={item.name}>
                  {item.name}
                  <FiArrowUpRight />
                </Link>
              ))}
            </div>
          </div>

          {/* Shop Categories */}
          <div className="tw-footer-column tw-shop-column">
            <h3>Shop Categories</h3>

            <div className="tw-footer-links">
              {shopCategories.map((item) => (
                <Link to={item.path} key={item.name}>
                  {item.name}
                  <FiArrowUpRight />
                </Link>
              ))}
            </div>
          </div>

          {/* Customer Support */}
          <div className="tw-footer-column">
            <h3>Customer Support</h3>

            <div className="tw-footer-links">
              {supportLinks.map((item) => (
                <Link to={item.path} key={item.name}>
                  {item.name}
                  <FiArrowUpRight />
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="tw-footer-column tw-contact-column">
            <h3>Get in Touch</h3>

            <div className="tw-contact-item">
              <FiMapPin />

              <div>
                <strong>HSR Layout</strong>
                <span>#2612, 27th Main Road,</span>
                <span>1st Sector, Bengaluru</span>
                <span>Karnataka 560102</span>
              </div>
            </div>

            <div className="tw-contact-item">
              <FiMapPin />

              <div>
                <strong>HRBR Layout</strong>
                <span>No. 404, 2nd Floor, CMR Main Road,</span>
                <span>HRBR Layout, 2nd Block,</span>
                <span>Kalyan Nagar, Bengaluru 560043</span>
              </div>
            </div>

            <a
              href="tel:+919886048525"
              className="tw-contact-item"
            >
              <FiPhone />
              <span>+91 98860 48525</span>
            </a>

            <a
              href="mailto:tesorworld@gmail.com"
              className="tw-contact-item"
            >
              <FiMail />
              <span>tesorworld@gmail.com</span>
            </a>

          </div>

        </div>

        {/* Footer Bottom */}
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
