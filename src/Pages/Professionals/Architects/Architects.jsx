
import React from "react";
import ProfessionalPage from "../ProfessionalPage";

const data = {
  breadcrumb: "Architects",
  eyebrow: "FOR ARCHITECTS",
  heroTitle: "Design Partnerships for Visionary Architects",
  heroDescription:
    "Bespoke décor, furniture and lifestyle solutions that align with your architectural vision.",
  heroButton: "Partner with Us",
  heroImage: "/images/professionals/architects-hero.webp",

  benefits: [
    {
      icon: "layers",
      title: "Extensive Product Range",
      description: "Furniture, lighting, art and décor",
    },
    {
      icon: "tool",
      title: "Customisation Support",
      description: "Tailored to your project needs",
    },
    {
      icon: "box",
      title: "Technical Assistance",
      description: "Specifications and material details",
    },
    {
      icon: "support",
      title: "Dedicated Team",
      description: "End to end project support",
    },
  ],

  introEyebrow: "BUILT FOR YOUR VISION",
  introTitle: "Products That Complement Architecture",
  introDescription:
    "Explore a refined selection of products designed to complement residential, commercial and hospitality spaces.",
  introImage: "/images/professionals/architects-collection.webp",
  introImageAlt: "Contemporary architectural interior",
  introPoints: [
    "Furniture and décor for architectural projects",
    "Product and material information",
    "Customisation discussions",
    "Support for residential and commercial projects",
  ],
  introLink: "Explore Project Solutions",

  processTitle: "Our Collaboration Process",
  processDescription:
    "From concept to completion, we support you at every stage.",
  steps: [
    {
      icon: "file",
      title: "Connect",
      description: "Share your project requirements.",
    },
    {
      icon: "users",
      title: "Consult",
      description: "Get curated product recommendations.",
    },
    {
      icon: "tool",
      title: "Customise",
      description: "Explore sizes, finishes and material options.",
    },
    {
      icon: "briefcase",
      title: "Execute",
      description: "Coordinate sourcing and project support.",
    },
  ],

  formEyebrow: "ARCHITECT PARTNERSHIP",
  formTitle: "Architect Partnership Enquiry",
  formDescription:
    "Tell us about your practice and project interests.",
  formImage: "/images/professionals/architects-enquiry.webp",
  formImageAlt: "Architectural drawing and drafting instruments",
  imageCaption: "Ideas shaped into lasting spaces.",
  businessLabel: "Firm / Studio Name",
  businessPlaceholder: "Your firm name",
  projectLabel: "Project Type",
  projectOptions: [
    "Residential Architecture",
    "Commercial Architecture",
    "Hospitality",
    "Institutional",
    "Interior Architecture",
    "Other",
  ],
  submitLabel: "Send Enquiry",

  finalTitle: "Let's Bring Your Vision to Life",
  finalDescription:
    "Connect with TESOR WORLD for thoughtful product and project collaboration.",
  finalButton: "Start a Conversation",
};

export default function Architects() {
  return <ProfessionalPage data={data} />;
}
