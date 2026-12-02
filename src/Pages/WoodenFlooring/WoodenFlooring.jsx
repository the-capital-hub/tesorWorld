
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiHeart,
  FiChevronDown,
  FiArrowRight,
  FiPhone,
  FiCalendar,
  FiSliders,
  FiX,
} from "react-icons/fi";

import productData from "../ProductDetails/productData";
import "./WoodenFlooring.css";

// Add your WhatsApp number with country code.
// Example: 919886048525
const WHATSAPP_NUMBER = "919886048525";

const FALLBACK_IMAGE =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="450">
      <rect width="100%" height="100%" fill="#f3eee5"/>
      <text x="50%" y="50%" text-anchor="middle"
        dominant-baseline="middle" fill="#806b50"
        font-family="Arial" font-size="22">
        TESOR WORLD
      </text>
    </svg>
  `);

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

// Normalize values to make filters case-insensitive.
const normalize = (value) =>
  String(value ?? "").trim().toLowerCase();

// Read filter values from product data.
const getFilterValue = (product, key) => {
  const filterData = product.filters || {};

  if (key === "category") {
    return (
      filterData.category ||
      product.subCategory ||
      product.flooringType ||
      product.type ||
      ""
    );
  }

  if (key === "material") {
    return filterData.material || product.material || "";
  }

  if (key === "finish") {
    return filterData.finish || product.finish || "";
  }

  if (key === "colour") {
    return (
      filterData.colour ||
      filterData.color ||
      product.colour ||
      product.color ||
      ""
    );
  }

  return "";
};

// Only show products belonging to Wooden Flooring.
const products = (Array.isArray(productData) ? productData : [])
  .filter(
    (product) =>
      normalize(product.category) === normalize("Wooden Flooring")
  )
  .map((product, index) => {
    const filterData = product.filters || {};

    return {
      ...product,
      ...filterData,
      id: product.id ?? product.slug ?? `wooden-flooring-${index}`,
      name: product.name || product.title || "Wooden Flooring",
      slug: product.slug || product.id,
      image:
        product.images?.[0] ||
        product.image ||
        product.thumbnail ||
        FALLBACK_IMAGE,
      category: getFilterValue(product, "category"),
      material: getFilterValue(product, "material"),
      finish: getFilterValue(product, "finish"),
      colour: getFilterValue(product, "colour"),
    };
  });

const getInitialWishlist = () => {
  try {
    const saved = localStorage.getItem("tesorWishlist");
    const parsed = saved ? JSON.parse(saved) : [];

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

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

  const [wishlist, setWishlist] = useState(getInitialWishlist);

  // Keep wishlist synchronized with other pages/components.
  useEffect(() => {
    const syncWishlist = () => {
      setWishlist(getInitialWishlist());
    };

    window.addEventListener("storage", syncWishlist);
    window.addEventListener("tesorWishlistUpdated", syncWishlist);

    return () => {
      window.removeEventListener("storage", syncWishlist);
      window.removeEventListener("tesorWishlistUpdated", syncWishlist);
    };
  }, []);

  const toggleFilter = (key, value) => {
    setFilters((previous) => {
      const selected = previous[key];

      const updated = selected.some(
        (item) => normalize(item) === normalize(value)
      )
        ? selected.filter(
            (item) => normalize(item) !== normalize(value)
          )
        : [...selected, value];

      return {
        ...previous,
        [key]: updated,
      };
    });
  };

  const clearFilters = () => {
    setFilters({
      category: [],
      material: [],
      finish: [],
      colour: [],
    });
  };

  const toggleWishlist = (id) => {
    setWishlist((previous) => {
      const updated = previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id];

      try {
        localStorage.setItem(
          "tesorWishlist",
          JSON.stringify(updated)
        );
      } catch (error) {
        console.error("Unable to save wishlist:", error);
      }

      window.dispatchEvent(new Event("tesorWishlistUpdated"));

      return updated;
    });
  };

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      return Object.entries(filters).every(([key, selectedValues]) => {
        if (!selectedValues.length) return true;

        const productValue = normalize(
          getFilterValue(product, key)
        );

        return selectedValues.some(
          (selected) => normalize(selected) === productValue
        );
      });
    });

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

  const enquire = (message) => {
    const phone = WHATSAPP_NUMBER.replace(/\D/g, "");

    const url = phone
      ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
      : `https://wa.me/?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  const toggleGroup = (label) => {
    setExpanded((previous) => ({
      ...previous,
      [label]: !previous[label],
    }));
  };

  const renderSidebar = () => (
    <div className="wf-sidebar-inner">
      <div className="wf-filter-heading">
        <h3>Filter Products</h3>
        <button type="button" onClick={clearFilters}>
          Clear All
        </button>
      </div>

      {groups.map((group) => (
        <div className="wf-filter-group" key={group.key}>
          <button
            type="button"
            className="wf-filter-title"
            aria-expanded={!!expanded[group.label]}
            onClick={() => toggleGroup(group.label)}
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
                    checked={filters[group.key].some(
                      (item) =>
                        normalize(item) === normalize(option)
                    )}
                    onChange={() =>
                      toggleFilter(group.key, option)
                    }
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
          type="button"
          className="wf-filter-title"
          aria-expanded={!!expanded.Colour}
          onClick={() => toggleGroup("Colour")}
        >
          Colour

          <FiChevronDown
            className={
              expanded.Colour ? "wf-chevron-open" : ""
            }
          />
        </button>

        {expanded.Colour && (
          <div className="wf-colour-options">
            {colours.map((colour) => (
              <button
                key={colour.name}
                type="button"
                title={colour.name}
                aria-label={`Filter by ${colour.name}`}
                aria-pressed={filters.colour.some(
                  (item) =>
                    normalize(item) === normalize(colour.name)
                )}
                className={`wf-colour-swatch ${
                  filters.colour.some(
                    (item) =>
                      normalize(item) === normalize(colour.name)
                  )
                    ? "selected"
                    : ""
                }`}
                style={{ backgroundColor: colour.hex }}
                onClick={() =>
                  toggleFilter("colour", colour.name)
                }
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
          <button
            type="button"
            onClick={() => setMobileFilter((previous) => !previous)}
            aria-expanded={mobileFilter}
          >
            <FiSliders /> Filters
          </button>

          <span>{filteredProducts.length} Products</span>
        </div>

        <aside
          className={`wf-sidebar ${
            mobileFilter ? "wf-sidebar-visible" : ""
          }`}
        >
          <div className="wf-mobile-filter-header">
            <strong>Product Filters</strong>

            <button
              type="button"
              aria-label="Close filters"
              onClick={() => setMobileFilter(false)}
            >
              <FiX />
            </button>
          </div>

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
                onChange={(event) => setSort(event.target.value)}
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
                <article
                  className="wf-product-card"
                  key={product.id}
                >
                  <div className="wf-product-image">
                    <Link to={`/product/${product.slug}`}>
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        onError={(event) => {
                          event.currentTarget.onerror = null;
                          event.currentTarget.src = FALLBACK_IMAGE;
                        }}
                      />
                    </Link>

                    <button
                      type="button"
                      className={`wf-wishlist ${
                        wishlist.includes(product.id) ? "active" : ""
                      }`}
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={
                        wishlist.includes(product.id)
                          ? `Remove ${product.name} from wishlist`
                          : `Add ${product.name} to wishlist`
                      }
                      aria-pressed={wishlist.includes(product.id)}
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
                Try changing your filters to explore more flooring
                options.
              </p>

              <button type="button" onClick={clearFilters}>
                Clear Filters
              </button>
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
            From natural wood to modern engineered solutions, our
            flooring combines aesthetic appeal, strength and long term
            performance.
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
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = FALLBACK_IMAGE;
                }}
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
            Our flooring experts can help you find the perfect wooden
            flooring for your space, style and lifestyle.
          </p>
        </div>

        <div className="wf-contact-actions">
          <button
            type="button"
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
            type="button"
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
