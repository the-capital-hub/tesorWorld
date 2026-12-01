
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiHeart,
  FiChevronDown,
  FiArrowRight,
  FiPhone,
  FiCalendar,
  FiSliders,
} from "react-icons/fi";
import productData from "../ProductDetails/productData";
import "./WoodenFlooring.css";

const products = productData
  .filter((product) => product.category === "Wooden Flooring")
  .map((product) => ({
    ...product,
    ...product.filters,
    image: product.images?.[0],
  }));

const groups = [
  {
    label: "Category",
    key: "category",
    options: [
      "Oak Flooring",
      "Walnut Flooring",
      "Teak Flooring",
      "Natural Wood",
      "Herringbone",
      "Engineered Wood",
      "Laminate Flooring",
      "Textured Flooring",
    ],
  },
  {
    label: "Material",
    key: "material",
    options: [
      "Solid Wood",
      "Engineered Wood",
      "Laminate",
      "Bamboo",
      "Veneer",
      "Composite",
    ],
  },
  {
    label: "Finish",
    key: "finish",
    options: [
      "Matte",
      "Satin",
      "Glossy",
      "Brushed",
      "Hand Scraped",
    ],
  },
];

const colours = [
  { name: "Natural", hex: "#f2d5a6" },
  { name: "Light Oak", hex: "#dca45d" },
  { name: "Golden Brown", hex: "#a9682b" },
  { name: "Warm Brown", hex: "#87501f" },
  { name: "Dark Brown", hex: "#4c2b19" },
  { name: "Espresso", hex: "#28150e" },
];

const gallery = [
  "/images/wooden-flooring/gallery/flooring-home-1.webp",
  "/images/wooden-flooring/gallery/flooring-home-2.webp",
  "/images/wooden-flooring/gallery/flooring-home-3.webp",
  "/images/wooden-flooring/gallery/flooring-home-4.webp",
];

const WHATSAPP_NUMBER = "";

export default function WoodenFlooring() {
  const [filters, setFilters] = useState({
    category: [],
    material: [],
    finish: [],
    colour: [],
  });

  const [sort, setSort] = useState("featured");
  const [mobileFilter, setMobileFilter] = useState(false);

  const [expanded, setExpanded] = useState({
    Category: true,
    Material: true,
    Finish: true,
    Colour: true,
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("tesorWishlist")) || [];
    } catch {
      return [];
    }
  });

  const toggleFilter = (key, value) => {
    setFilters((old) => ({
      ...old,
      [key]: old[key].includes(value)
        ? old[key].filter((item) => item !== value)
        : [...old[key], value],
    }));
  };

  const toggleWishlist = (id) => {
    setWishlist((old) => {
      const updated = old.includes(id)
        ? old.filter((item) => item !== id)
        : [...old, id];

      localStorage.setItem("tesorWishlist", JSON.stringify(updated));
      window.dispatchEvent(new Event("tesorWishlistUpdated"));

      return updated;
    });
  };

  const filteredProducts = useMemo(() => {
    let result = products.filter(
      (product) =>
        (!filters.category.length ||
          filters.category.includes(product.category)) &&
        (!filters.material.length ||
          filters.material.includes(product.material)) &&
        (!filters.finish.length ||
          filters.finish.includes(product.finish)) &&
        (!filters.colour.length ||
          filters.colour.includes(product.colour))
    );

    if (sort === "az") {
      result = [...result].sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    }

    if (sort === "za") {
      result = [...result].sort((a, b) =>
        b.name.localeCompare(a.name)
      );
    }

    return result;
  }, [filters, sort]);

  const clearFilters = () => {
    setFilters({
      category: [],
      material: [],
      finish: [],
      colour: [],
    });
  };

  const enquire = (message) => {
    const phone = WHATSAPP_NUMBER.replace(/\D/g, "");

    const url = phone
      ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
      : `https://wa.me/?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  const renderSidebar = () => (
    <div className="wf-sidebar-inner">
      <div className="wf-filter-heading">
        <h3>Filter Products</h3>
        <button onClick={clearFilters}>Clear All</button>
      </div>

      {groups.map((group) => (
        <div className="wf-filter-group" key={group.key}>
          <button
            className="wf-filter-title"
            onClick={() =>
              setExpanded((old) => ({
                ...old,
                [group.label]: !old[group.label],
              }))
            }
          >
            {group.label}
            <FiChevronDown
              className={
                expanded[group.label] ? "wf-chevron-open" : ""
              }
            />
          </button>

          {expanded[group.label] && (
            <div className="wf-filter-options">
              {group.options.map((option) => (
                <label className="wf-checkbox" key={option}>
                  <input
                    type="checkbox"
                    checked={filters[group.key].includes(option)}
                    onChange={() => toggleFilter(group.key, option)}
                  />
                  <span className="wf-checkmark" />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      ))}

      <div className="wf-filter-group">
        <button
          className="wf-filter-title"
          onClick={() =>
            setExpanded((old) => ({
              ...old,
              Colour: !old.Colour,
            }))
          }
        >
          Colour
          <FiChevronDown
            className={expanded.Colour ? "wf-chevron-open" : ""}
          />
        </button>

        {expanded.Colour && (
          <div className="wf-colour-options">
            {colours.map((colour) => (
              <button
                key={colour.name}
                type="button"
                title={colour.name}
                aria-label={colour.name}
                className={`wf-colour-swatch ${
                  filters.colour.includes(colour.name) ? "selected" : ""
                }`}
                style={{ backgroundColor: colour.hex }}
                onClick={() => toggleFilter("colour", colour.name)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <main className="wooden-flooring-page">
      {/* HERO */}
      <section className="wf-hero">
        <div className="wf-hero-content">
          <span className="wf-eyebrow">
            WOODEN FLOORING COLLECTION
          </span>

          <h1>Natural Elegance Under Your Feet</h1>

          <p>
            A premium range of wooden flooring that brings warmth,
            sophistication and lasting value to your home.
          </p>

          <a href="#wf-products" className="wf-primary-btn">
            Explore Collection <FiArrowRight />
          </a>
        </div>
      </section>

      {/* FEATURES */}
      <section className="wf-features">
        <div className="wf-feature">
          <span className="wf-feature-symbol">♧</span>
          <div>
            <h4>Natural Wood Finishes</h4>
            <p>Authentic look and rich texture</p>
          </div>
        </div>

        <div className="wf-feature">
          <span className="wf-feature-symbol">▱</span>
          <div>
            <h4>Timeless Designs</h4>
            <p>From classic to contemporary</p>
          </div>
        </div>

        <div className="wf-feature">
          <span className="wf-feature-symbol">♢</span>
          <div>
            <h4>Premium Quality</h4>
            <p>Durable, stable and long lasting</p>
          </div>
        </div>

        <div className="wf-feature">
          <span className="wf-feature-symbol">⌂</span>
          <div>
            <h4>Perfect for Every Space</h4>
            <p>Living, bedroom, dining, office and more</p>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="wf-products-section" id="wf-products">
        <div className="wf-mobile-filter-bar">
          <button onClick={() => setMobileFilter(!mobileFilter)}>
            <FiSliders /> Filters
          </button>

          <span>{filteredProducts.length} Products</span>
        </div>

        <aside
          className={`wf-sidebar ${
            mobileFilter ? "wf-sidebar-visible" : ""
          }`}
        >
          {renderSidebar()}
        </aside>

        <div className="wf-products-content">
          <div className="wf-products-heading">
            <div>
              <h2>Wooden Flooring Collection</h2>
              <p>Explore flooring styles for beautiful spaces.</p>
              <p className="wf-result-count">
                Showing {filteredProducts.length} products
              </p>
            </div>

            <div className="wf-sort">
              <label htmlFor="wf-sort">Sort by</label>

              <select
                id="wf-sort"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="az">Name: A to Z</option>
                <option value="za">Name: Z to A</option>
              </select>
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="wf-product-grid">
              {filteredProducts.map((product) => (
                <article className="wf-product-card" key={product.id}>
                  <div className="wf-product-image">
                    <Link to={`/product/${product.slug}`}>
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                      />
                    </Link>

                    <button
                      type="button"
                      className={`wf-wishlist ${
                        wishlist.includes(product.id) ? "active" : ""
                      }`}
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={`Add ${product.name} to wishlist`}
                    >
                      <FiHeart />
                    </button>

                    <button
                      type="button"
                      className="wf-quick-enquiry"
                      onClick={() =>
                        enquire(
                          `Hello TESOR WORLD, I would like details about ${product.name}.`
                        )
                      }
                    >
                      Enquire Now <FiArrowRight />
                    </button>
                  </div>

                  <div className="wf-product-info">
                    <span>{product.material}</span>
                    <h3>{product.name}</h3>

                    <Link
                      to={`/product/${product.slug}`}
                      className="wf-view-details"
                    >
                      View Details <FiArrowRight />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="wf-empty-state">
              <h3>No products found</h3>
              <p>
                Try changing your filters to explore more flooring options.
              </p>
              <button onClick={clearFilters}>Clear Filters</button>
            </div>
          )}
        </div>
      </section>

      {/* CRAFT BANNER */}
      <section className="wf-craft-banner">
        <div className="wf-craft-image" />

        <div className="wf-craft-content">
          <span className="wf-eyebrow">THE CRAFT OF FLOORING</span>

          <h2>Flooring that Builds Beautiful Homes</h2>

          <p>
            From natural wood to modern engineered solutions, our flooring
            combines aesthetic appeal, strength and long term performance.
          </p>

          <a href="#wf-gallery" className="wf-primary-btn">
            Explore Flooring Designs <FiArrowRight />
          </a>
        </div>
      </section>

      {/* GALLERY */}
      <section className="wf-gallery-section" id="wf-gallery">
        <div className="wf-section-title">
          <span />
          <h2>Wooden Flooring in Beautiful Homes</h2>
          <span />
        </div>

        <div className="wf-gallery-grid">
          {gallery.map((image, index) => (
            <div className="wf-gallery-image" key={image}>
              <img
                src={image}
                alt={`Wooden flooring interior ${index + 1}`}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="wf-contact-cta">
        <div className="wf-contact-copy">
          <h2>Need Help Choosing Wooden Flooring?</h2>

          <p>
            Our flooring experts can help you find the perfect wooden flooring
            for your space, style and lifestyle.
          </p>
        </div>

        <div className="wf-contact-actions">
          <button
            className="wf-outline-btn"
            onClick={() =>
              enquire(
                "Hello TESOR WORLD, I would like to talk to an expert about wooden flooring."
              )
            }
          >
            <FiPhone /> Talk to an Expert
          </button>

          <button
            className="wf-dark-btn"
            onClick={() =>
              enquire(
                "Hello TESOR WORLD, I would like a callback regarding wooden flooring."
              )
            }
          >
            <FiCalendar /> Get a Call Back
          </button>
        </div>
      </section>
    </main>
  );
}
