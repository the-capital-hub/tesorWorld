import React from "react";
import { Link } from "react-router-dom";
import "./PrivacyPolicy/PrivacyPolicy.css";

const sections = [
  { title: "Website Usage", text: "Users must use this website for lawful purposes and must not engage in activities that may affect its functionality or security." },
  { title: "Product Information", text: "We make reasonable efforts to ensure product descriptions, specifications, images and pricing information are accurate. Slight variations in colour, texture, finish and appearance may occur." },
  { title: "Pricing and Availability", text: "Product prices and availability are subject to change without prior notice. An order is subject to confirmation by Tesor World." },
  { title: "Orders and Payments", text: "Orders may be accepted, modified or cancelled in accordance with applicable business policies and payment conditions." },
  { title: "Intellectual Property", text: "All website content, branding, logos, product descriptions and original materials are protected by applicable intellectual property laws." },
  { title: "Limitation of Liability", text: "Tesor World shall not be responsible for losses arising from circumstances beyond its reasonable control, subject to applicable laws." },
  { title: "Governing Law", text: "These terms shall be governed by the applicable laws of India. The jurisdiction specified in the existing website terms is Jaipur, Rajasthan; please confirm the appropriate jurisdiction with the business before publishing." },
];

export default function TermsConditions() {
  return (
    <main className="tw-privacy-page">
      <section className="tw-privacy-hero">
        <div className="tw-privacy-hero-content">
          <span className="tw-privacy-eyebrow">LEGAL INFORMATION</span>
          <h1>Terms &amp; Conditions</h1>
          <p>Welcome to Tesor World. By accessing or using our website, you agree to comply with the following terms and conditions.</p>
        </div>
      </section>
      <section className="tw-privacy-content">
        <div className="tw-privacy-container">
          {sections.map((section, index) => (
            <article className="tw-privacy-section" key={section.title}>
              <span className="tw-privacy-number">{String(index + 1).padStart(2, "0")}</span>
              <h2>{section.title}</h2>
              <p>{section.text}</p>
            </article>
          ))}
          <article className="tw-privacy-section">
            <h2>Contact</h2>
            <p>For questions about these terms, contact tesorworld@gmail.com.</p>
            <Link to="/contact">Contact Tesor World</Link>
          </article>
        </div>
      </section>
    </main>
  );
}
