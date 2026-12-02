
import React from "react";
import ProfessionalPage from "../ProfessionalPage";

const data = {
  breadcrumb: "Interior Designers",
  eyebrow: "FOR INTERIOR DESIGNERS",
  heroTitle: "A Collaborative Space for Design Professionals",
  heroDescription:
    "Partner with TESOR WORLD to create timeless, character rich spaces for your clients.",
  heroButton: "Register as a Designer",
  heroImage: "/images/professionals/interior-designers-hero.webp",

  benefits: [
    {
      icon: "shield",
      title: "Exclusive Access",
      description: "Curated collections and new launches",
    },
    {
      icon: "percent",
      title: "Special Trade Pricing",
      description: "Dedicated professional benefits",
    },
    {
      icon: "briefcase",
      title: "Project Support",
      description: "From selection to installation",
    },
    {
      icon: "users",
      title: "Personal Assistance",
      description: "A dedicated relationship team",
    },
  ],

  introEyebrow: "DESIGN WITH TESOR",
  introTitle: "Curated Pieces for Exceptional Interiors",
  introDescription:
    "Discover a considered range of furniture, lighting, art and décor designed to complement diverse interior styles and project scales.",
  introImage: "/images/professionals/designer-collection.webp",
  introImageAlt: "Luxury interior with curated furniture and décor",
  introPoints: [
    "Access to curated home décor collections",
    "Support with product selection",
    "Personalised project assistance",
    "Professional partnership opportunities",
  ],
  introLink: "Explore Collections",

  processTitle: "How It Works",
  processDescription:
    "A simple and seamless partnership process for design professionals.",
  steps: [
    {
      icon: "file",
      title: "Register",
      description: "Join our professional programme.",
    },
    {
      icon: "users",
      title: "Get Verified",
      description: "Our team will verify your details.",
    },
    {
      icon: "shield",
      title: "Access Benefits",
      description: "Discuss trade pricing and design support.",
    },
    {
      icon: "briefcase",
      title: "Collaborate",
      description: "Bring your vision to life with TESOR.",
    },
  ],

  formEyebrow: "BECOME A PARTNER",
  formTitle: "Join Our Designer Program",
  formDescription:
    "Share your details and our team will get in touch with you.",
  formImage: "/images/professionals/designer-enquiry.webp",
  formImageAlt: "Elegant golden vase in a luxury interior",
  imageCaption: "Thoughtful details. Timeless spaces.",
  formTitle: "Join Our Designer Program",
  businessLabel: "Business / Studio Name",
  businessPlaceholder: "Your studio name",
  projectLabel: "Type of Design Practice",
  projectOptions: [
    "Residential Interiors",
    "Commercial Interiors",
    "Hospitality",
    "Luxury Residential",
    "Independent Designer",
    "Other",
  ],
  submitLabel: "Submit Application",

  finalTitle: "Let's Design Beyond Ordinary",
  finalDescription:
    "Build meaningful spaces with a partner who values detail, quality and timeless design.",
  finalButton: "Become a Partner",
};

export default function InteriorDesigners() {
  return <ProfessionalPage data={data} />;
}
