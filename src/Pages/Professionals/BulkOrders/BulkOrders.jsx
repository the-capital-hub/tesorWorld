
import React from "react";
import ProfessionalPage from "../ProfessionalPage";

const data = {
  breadcrumb: "Bulk Orders",
  eyebrow: "FOR BULK ORDERS",
  heroTitle: "Tailored Solutions for Large Scale Needs",
  heroDescription:
    "Flexible and customised sourcing for residential, commercial and hospitality projects.",
  heroButton: "Request a Bulk Quote",
  heroImage: "/images/professionals/bulk-orders-hero.webp",

  benefits: [
    {
      icon: "briefcase",
      title: "Large Volume Supply",
      description: "For homes, hotels and commercial spaces",
    },
    {
      icon: "tool",
      title: "Custom Solutions",
      description: "Sizes, finishes and materials as needed",
    },
    {
      icon: "percent",
      title: "Competitive Pricing",
      description: "Special rates for bulk orders",
    },
    {
      icon: "truck",
      title: "Reliable Fulfilment",
      description: "Timely and secure delivery coordination",
    },
  ],

  introEyebrow: "IDEAL FOR",
  introTitle: "Residential, Commercial & Hospitality Projects",
  introDescription:
    "From boutique residences to large hospitality spaces, explore product sourcing solutions suited to your project requirements.",
  introImage: "/images/professionals/bulk-collection.webp",
  introImageAlt: "Premium furniture in a luxury hospitality space",
  introPoints: [
    "Bulk furniture and décor requirements",
    "Multiple product category sourcing",
    "Project based quotation discussions",
    "Custom product and quantity enquiries",
  ],
  introLink: "Explore Collections",

  processTitle: "Bulk Order Process",
  processDescription:
    "A streamlined process designed around your project requirements.",
  steps: [
    {
      icon: "file",
      title: "Enquire",
      description: "Share your bulk requirements.",
    },
    {
      icon: "search",
      title: "Consult",
      description: "Receive curated options and a quote.",
    },
    {
      icon: "shield",
      title: "Confirm",
      description: "Finalise products, quantities and timelines.",
    },
    {
      icon: "box",
      title: "Deliver",
      description: "Coordinate order fulfilment and delivery.",
    },
  ],

  formEyebrow: "PROJECT PROCUREMENT",
  formTitle: "Request a Bulk Quote",
  formDescription:
    "Tell us about your project and product requirements.",
  formImage: "/images/professionals/bulk-orders-enquiry.webp",
  formImageAlt: "Premium TESOR branded product packaging",
  imageCaption: "Sourcing solutions for projects of every scale.",
  businessLabel: "Organisation / Project Name",
  businessPlaceholder: "Your organisation or project",
  projectLabel: "Project Type",
  projectOptions: [
    "Residential Project",
    "Hotel / Hospitality",
    "Commercial Office",
    "Retail Space",
    "Real Estate Development",
    "Other",
  ],
  submitLabel: "Request Quote",

  finalTitle: "Planning a Larger Project?",
  finalDescription:
    "Share your requirements and let our team discuss a suitable sourcing solution.",
  finalButton: "Request a Quote",
};

export default function BulkOrders() {
  return <ProfessionalPage data={data} />;
}
