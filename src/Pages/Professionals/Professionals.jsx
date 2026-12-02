import React, { useState } from "react";
import {
  FiArrowRight,
  FiDownload,
  FiGrid,
  FiHome,
  FiTool,
  FiBriefcase,
  FiAward,
  FiUsers,
  FiLayers,
  FiCheckCircle,
  FiHeadphones,
} from "react-icons/fi";

import "./Professionals.css";

const collections = [
  { name: "Furniture", image: "/images/furniture/products/modern-sofa.webp", link: "/shop/furniture" },
  { name: "Brass & Décor", image: "/images/brass/products/brass-ganesha-idol.webp", link: "/shop/brass" },
  { name: "Mandir", image: "/images/mandir/products/carved-wooden-mandir.webp", link: "/shop/mandir" },
  { name: "Curtains & Blinds", image: "/images/curtains-blinds/products/linen-curtain.webp", link: "/shop/curtains-blinds" },
  { name: "Wooden Flooring", image: "/images/wooden-flooring/products/oak-flooring.webp", link: "/shop/wooden-flooring" },
  { name: "Wallpaper", image: "/images/wallpaper/products/floral-wallpaper.webp", link: "/shop/wallpaper" },
  { name: "Tableware", image: "/images/tableware/products/elegant-dinner-set.webp", link: "/shop/tableware" },
];

const professionals = [
  { title: "Interior Designers", description: "Creative partners for unique interiors", icon: <FiGrid /> },
  { title: "Architects", description: "Curated solutions for architectural visions", icon: <FiHome /> },
  { title: "Builders", description: "Reliable sourcing for residential and commercial projects", icon: <FiTool /> },
  { title: "Interior Consultants", description: "A wide range of styles for every client need", icon: <FiBriefcase /> },
];

const advantages = [
  { title: "Curated Collections", description: "Premium and diverse range", icon: <FiAward /> },
  { title: "Exclusive Support", description: "Dedicated assistance for professional projects", icon: <FiUsers /> },
  { title: "Project Solutions", description: "From concept to curation", icon: <FiLayers /> },
  { title: "Trusted Quality", description: "Craftsmanship and lasting value", icon: <FiCheckCircle /> },
];

const steps = [
  { title: "Register", description: "Share your professional details with us.", icon: <FiBriefcase /> },
  { title: "Connect", description: "Our team will get in touch with you.", icon: <FiUsers /> },
  { title: "Select", description: "Explore and curate from our collections.", icon: <FiGrid /> },
  { title: "Collaborate", description: "Work with us on your project requirements.", icon: <FiLayers /> },
];

const projects = [
  { title: "Luxury Living Room", image: "/images/professionals/projects/project-living.webp" },
  { title: "Contemporary Dining", image: "/images/professionals/projects/project-dining.webp" },
  { title: "Elegant Bedroom", image: "/images/professionals/projects/project-bedroom.webp" },
  { title: "Traditional Mandir", image: "/images/professionals/projects/project-mandir.webp" },
];

const initialForm = {
  name: "",
  company: "",
  profession: "",
  email: "",
  phone: "",
  projectDetails: "",
};

const Professionals = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const scrollToForm = () => {
    document.getElementById("professional-enquiry")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    setSubmitted(false);
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = "Please enter your full name.";
    if (!form.company.trim()) nextErrors.company = "Please enter your company or studio name.";
    if (!form.profession) nextErrors.profession = "Please select your profession.";
    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!/^[0-9]{10}$/.test(form.phone.replace(/\s/g, ""))) {
      nextErrors.phone = "Please enter a valid 10 digit phone number.";
    }
    if (!form.projectDetails.trim()) {
      nextErrors.projectDetails = "Please describe your project.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validateForm()) return;

    // Replace this placeholder with the verified TESOR WORLD WhatsApp number.
    const whatsappNumber = "91XXXXXXXXXX";

    if (!/^\d{10,15}$/.test(whatsappNumber)) {
      window.alert("Please add the verified TESOR WORLD WhatsApp number in Professionals.jsx before using the enquiry form.");
      return;
    }

    const message = [
      "Hello TESOR WORLD,",
      "",
      "I am interested in becoming a professional partner.",
      "",
      `Full Name: ${form.name}`,
      `Company / Studio: ${form.company}`,
      `Profession: ${form.profession}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      "",
      "Project Details:",
      form.projectDetails,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
    setForm(initialForm);
    setErrors({});
  };

  return (
    <main className="tw-professionals">
      <section className="tw-pro-hero">
        <div className="tw-pro-hero-bg" aria-hidden="true" />
        <div className="tw-pro-hero-content">
          <span className="tw-pro-eyebrow">FOR DESIGN PROFESSIONALS</span>
          <h1>Designed for<br />Professionals</h1>
          <p>
            A trusted partner for Interior Designers, Architects and Design
            Consultants to create extraordinary spaces with curated furniture,
            décor and lifestyle collections.
          </p>
          <div className="tw-pro-hero-buttons">
            <button type="button" className="tw-pro-primary-btn" onClick={scrollToForm}>
              Become a TESOR Partner <FiArrowRight />
            </button>
            <a href="/brochure/tesor-world-brochure.pdf" className="tw-pro-secondary-btn" download>
              Download Brochure <FiDownload />
            </a>
          </div>
        </div>
      </section>

      <section className="tw-pro-serve section-pad">
        <div className="tw-pro-section-heading">
          <span className="tw-pro-eyebrow">OUR PROFESSIONAL NETWORK</span>
          <h2>Who We Serve</h2>
          <p>Collaborating with design professionals who shape exceptional spaces.</p>
        </div>
        <div className="tw-pro-serve-grid">
          {professionals.map((item) => (
            <article className="tw-pro-serve-card" key={item.title}>
              <div className="tw-pro-line-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="tw-pro-advantage">
        <div className="tw-pro-advantage-image">
          <img
            src="/images/professionals/professional-advantage.webp"
            alt="TESOR WORLD curated interior design collection"
            loading="lazy"
          />
        </div>
        <div className="tw-pro-advantage-content">
          <span className="tw-pro-eyebrow">THE TESOR ADVANTAGE</span>
          <h2>Why Partner With TESOR</h2>
          <p className="tw-pro-advantage-intro">
            More than a product source, a design partner committed to your success.
          </p>
          <div className="tw-pro-advantage-grid">
            {advantages.map((item) => (
              <article className="tw-pro-advantage-card" key={item.title}>
                <div className="tw-pro-line-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="tw-pro-collections section-pad">
        <div className="tw-pro-section-heading">
          <span className="tw-pro-eyebrow">EXPLORE TESOR</span>
          <h2>Our Collections</h2>
          <p>A comprehensive range to bring your design vision to life.</p>
        </div>
        <div className="tw-pro-collection-grid">
          {collections.map((item) => (
            <a href={item.link} className="tw-pro-collection-card" key={item.name}>
              <div className="tw-pro-collection-image">
                <img src={item.image} alt={item.name} loading="lazy" />
                <span className="tw-pro-collection-arrow"><FiArrowRight /></span>
              </div>
              <h3>{item.name}</h3>
            </a>
          ))}
        </div>
      </section>

      <section className="tw-pro-process section-pad">
        <div className="tw-pro-process-intro">
          <span className="tw-pro-eyebrow">A SIMPLE PROCESS</span>
          <h2>How It Works</h2>
          <p>Partnering with TESOR is simple, seamless and designed for professionals.</p>
        </div>
        <div className="tw-pro-process-grid">
          {steps.map((step, index) => (
            <div className="tw-pro-process-item" key={step.title}>
              <article className="tw-pro-process-card">
                <span className="tw-pro-step-number">0{index + 1}</span>
                <div className="tw-pro-process-icon">{step.icon}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
              {index !== steps.length - 1 && (
                <span className="tw-pro-process-arrow" aria-hidden="true">
                  <FiArrowRight />
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="tw-pro-showcase section-pad">
        <div className="tw-pro-section-heading">
          <span className="tw-pro-eyebrow">INSPIRATION IN EVERY DETAIL</span>
          <h2>Project Showcase</h2>
          <p>Spaces brought to life in collaboration with leading design professionals.</p>
        </div>
        <div className="tw-pro-project-grid">
          {projects.map((project) => (
            <article className="tw-pro-project-card" key={project.title}>
              <img src={project.image} alt={project.title} loading="lazy" />
              <div className="tw-pro-project-caption">
                <h3>{project.title}</h3>
                <FiArrowRight />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="tw-pro-enquiry" id="professional-enquiry">
        <div className="tw-pro-enquiry-intro">
          <span className="tw-pro-eyebrow">LET'S COLLABORATE</span>
          <h2>Become a<br />TESOR Partner</h2>
          <p>
            Tell us about your practice and project requirements. Our team will
            get in touch with you soon.
          </p>
          <div className="tw-pro-support">
            <FiHeadphones />
            <span>Professional assistance for your projects</span>
          </div>
          <div className="tw-pro-decorative-mark" aria-hidden="true">✦</div>
        </div>

        <div className="tw-pro-form-wrap">
          <form className="tw-pro-form" onSubmit={handleSubmit} noValidate>
            <div className="tw-pro-form-heading">
              <span className="tw-pro-eyebrow">PARTNER ENQUIRY</span>
              <h2>Tell Us About Your Project</h2>
              <p>Share a few details and our team can understand your requirements.</p>
            </div>

            <div className="tw-pro-form-grid">
              <div className="tw-pro-field">
                <label htmlFor="pro-name">Full Name <span>*</span></label>
                <input id="pro-name" type="text" name="name" placeholder="Enter your name" value={form.name} onChange={handleChange} />
                {errors.name && <small>{errors.name}</small>}
              </div>

              <div className="tw-pro-field">
                <label htmlFor="pro-company">Company / Studio Name <span>*</span></label>
                <input id="pro-company" type="text" name="company" placeholder="Enter company or studio name" value={form.company} onChange={handleChange} />
                {errors.company && <small>{errors.company}</small>}
              </div>

              <div className="tw-pro-field">
                <label htmlFor="pro-profession">Profession <span>*</span></label>
                <select id="pro-profession" name="profession" value={form.profession} onChange={handleChange}>
                  <option value="">Select your profession</option>
                  <option value="Interior Designer">Interior Designer</option>
                  <option value="Architect">Architect</option>
                  <option value="Builder">Builder</option>
                  <option value="Interior Consultant">Interior Consultant</option>
                  <option value="Other">Other</option>
                </select>
                {errors.profession && <small>{errors.profession}</small>}
              </div>

              <div className="tw-pro-field">
                <label htmlFor="pro-email">Email Address <span>*</span></label>
                <input id="pro-email" type="email" name="email" placeholder="Enter your email" value={form.email} onChange={handleChange} />
                {errors.email && <small>{errors.email}</small>}
              </div>

              <div className="tw-pro-field">
                <label htmlFor="pro-phone">Phone Number <span>*</span></label>
                <div className="tw-pro-phone">
                  <span>+91</span>
                  <input id="pro-phone" type="tel" name="phone" inputMode="numeric" maxLength="10" placeholder="Enter your phone number" value={form.phone} onChange={handleChange} />
                </div>
                {errors.phone && <small>{errors.phone}</small>}
              </div>

              <div className="tw-pro-field tw-pro-project-field">
                <label htmlFor="pro-project">Project Details <span>*</span></label>
                <textarea id="pro-project" name="projectDetails" rows="4" placeholder="Tell us about your project, timeline and requirements" value={form.projectDetails} onChange={handleChange} />
                {errors.projectDetails && <small>{errors.projectDetails}</small>}
              </div>
            </div>

            <div className="tw-pro-form-bottom">
              <button type="submit" className="tw-pro-submit-btn">
                Submit Enquiry <FiArrowRight />
              </button>
              {submitted && (
                <p className="tw-pro-success">
                  <FiCheckCircle /> WhatsApp enquiry opened successfully.
                </p>
              )}
            </div>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Professionals;
