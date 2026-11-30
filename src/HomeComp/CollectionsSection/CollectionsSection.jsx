
import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import "./CollectionsSection.css";

const categories = [
  {
    name: "Home Mandirs",
    image:
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=85",
    link: "/shop/home-mandirs",
  },
  {
    name: "Brass Collection",
    image:
      "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=85",
    link: "/shop/brass-collection",
  },
  {
    name: "Furniture & Sofas",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85",
    link: "/shop/furniture-sofas",
  },
  {
    name: "Garden Décor",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
    link: "/shop/garden-decor",
  },
  {
    name: "Wall Décor",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=85",
    link: "/shop/wall-decor",
  },
  {
    name: "Home Fragrances",
    image:
      "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=900&q=85",
    link: "/shop/home-fragrances",
  },
  {
    name: "Curtains & Blinds",
    image:
      "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=900&q=85",
    link: "/shop/curtains-blinds",
  },
  {
    name: "Tableware",
    image:
      "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=900&q=85",
    link: "/shop/tableware",
  },
  {
    name: "Wallpapers",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85",
    link: "/shop/wallpapers",
  },
  {
    name: "Paintings",
    image:
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=85",
    link: "/shop/paintings",
  },
  {
    name: "Wooden Flooring",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85",
    link: "/shop/wooden-flooring",
  },
  {
    name: "Mattresses",
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=85",
    link: "/shop/mattresses",
  },
];

const CollectionsSection = () => {
  return (
    <section className="tw-collections">

      {/* Decorative background elements */}
      <div className="tw-collections-leaf tw-leaf-left" />
      <div className="tw-collections-leaf tw-leaf-right" />

      <div className="tw-collections-container">

        {/* Section heading */}
        <div className="tw-collections-heading">

          <div className="tw-collections-eyebrow">
            <span />
            EXPLORE OUR COLLECTIONS
            <span />
          </div>

          <h2>
            Shop by <span>Categories</span>
          </h2>

          <p>
            Explore our carefully curated collections and discover
            products that make every space more beautiful.
          </p>

          <div className="tw-collections-ornament">
            <span />
            <i>✧</i>
            <span />
          </div>

        </div>

        {/* Category cards */}
        <div className="tw-category-grid">

          {categories.map((category, index) => (
            <a
              href={category.link}
              className="tw-category-card"
              key={category.name}
              style={{ "--card-index": index }}
            >

              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
              />

              <div className="tw-category-overlay" />

              <div className="tw-category-content">

                <div className="tw-category-title-row">
                  <span className="tw-category-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3>{category.name}</h3>
                </div>

                <span className="tw-category-link">
                  Explore Collection
                  <FiArrowUpRight />
                </span>

              </div>

              <span className="tw-category-border" />

            </a>
          ))}

        </div>

      </div>
    </section>
  );
};

export default CollectionsSection;
