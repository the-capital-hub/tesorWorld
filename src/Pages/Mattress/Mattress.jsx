
import React, { useMemo, useState } from "react";
import {
  FiHeart,
  FiChevronDown,
  FiArrowRight,
  FiPhone,
  FiCalendar,
  FiSliders,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import productData from "../ProductDetails/productData";
import "./Mattress.css";

const products = productData
  .filter((product) => product.category === "Mattress")
  .map((product) => ({
    ...product,
    ...product.filters,
  }));

const filterGroups = [
  {
    title: "Mattress Type",
    key: "type",
    options: [
      "Memory Foam",
      "Orthopedic",
      "Latex",
      "Pocket Spring",
      "Bonnell Spring",
      "Hybrid",
      "Pillow Top",
      "Comfort Mattress",
    ],
  },
  {
    title: "Size",
    key: "size",
    options: ["Single", "Double", "Queen", "King", "Custom Size"],
  },
  {
    title: "Firmness",
    key: "firmness",
    options: ["Soft", "Medium", "Firm", "Extra Firm"],
  },
  {
    title: "Material",
    key: "material",
    options: [
      "Memory Foam",
      "Natural Latex",
      "Pocket Spring",
      "Bonnell Spring",
      "Coir",
      "Hybrid",
    ],
  },
];

const galleryImages = [
  "/images/mattress/gallery/mattress-bedroom-1.webp",
  "/images/mattress/gallery/mattress-bedroom-2.webp",
  "/images/mattress/gallery/mattress-bedroom-3.webp",
  "/images/mattress/gallery/mattress-bedroom-4.webp",
];

const WHATSAPP_NUMBER = "";

export default function Mattress() {
  const [filters, setFilters] = useState({
    type: [],
    size: [],
    firmness: [],
    material: [],
  });

  const [sortBy, setSortBy] = useState("featured");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const [expanded, setExpanded] = useState({
    "Mattress Type": true,
    Size: true,
    Firmness: true,
    Material: true,
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("tesorWishlist")) || [];
    } catch {
      return [];
    }
  });

  const toggleFilter = (key, value) => {
    setFilters((previous) => ({
      ...previous,
      [key]: previous[key].includes(value)
        ? previous[key].filter((item) => item !== value)
        : [...previous[key], value],
    }));
  };

  const toggleWishlist = (id) => {
    setWishlist((previous) => {
      const updated = previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id];

      localStorage.setItem("tesorWishlist", JSON.stringify(updated));
      window.dispatchEvent(new Event("tesorWishlistUpdated"));

      return updated;
    });
  };

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      return (
        (!filters.type.length || filters.type.includes(product.type)) &&
        (!filters.size.length || filters.size.includes(product.size)) &&
        (!filters.firmness.length ||
          filters.firmness.includes(product.firmness)) &&
        (!filters.material.length ||
          filters.material.includes(product.material))
      );
    });

    if (sortBy === "az") {
      result = [...result].sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    }

    if (sortBy === "za") {
      result = [...result].sort((a, b) =>
        b.name.localeCompare(a.name)
      );
    }

    return result;
  }, [filters, sortBy]);

  const clearFilters = () => {
    setFilters({
      type: [],
      size: [],
      firmness: [],
      material: [],
    });
  };

  const openWhatsApp = (message) => {
    if (!WHATSAPP_NUMBER) {
      alert("Please add your verified WhatsApp number in Mattress.jsx");
      return;
    }

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const renderFilters = () => (
    <div className="mt-sidebar-inner">
      <div className="mt-filter-heading">
        <h3>Filter Products</h3>
        <button onClick={clearFilters}>Clear All</button>
      </div>

      {filterGroups.map((group) => (
        <div className="mt-filter-group" key={group.key}>
          <button
            className="mt-filter-title"
            onClick={() =>
              setExpanded((previous) => ({
                ...previous,
                [group.title]: !previous[group.title],
              }))
            }
          >
            <span>{group.title}</span>
            <FiChevronDown
              className={expanded[group.title] ? "mt-chevron-open" : ""}
            />
          </button>

          {expanded[group.title] && (
            <div className="mt-filter-options">
              {group.options.map((option) => (
                <label className="mt-checkbox" key={option}>
                  <input
                    type="checkbox"
                    checked={filters[group.key].includes(option)}
                    onChange={() => toggleFilter(group.key, option)}
                  />
                  <span className="mt-checkmark" />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <main className="mattress-page">

      {/* HERO */}
      <section className="mt-hero">
        <div className="mt-hero-content">
          <span className="mt-eyebrow">MATTRESS COLLECTION</span>
          <h1>Sleep Better. Live Beautifully.</h1>

          <p>
            Explore mattresses designed for comfort,
            support and a more restful sleeping experience.
          </p>

          <a href="#mt-products" className="mt-primary-btn">
            Explore Collection <FiArrowRight />
          </a>
        </div>
      </section>

      {/* FEATURE STRIP */}
      <section className="mt-features">
        <div className="mt-feature">
          <span className="mt-feature-icon">⌑</span>
          <div>
            <h4>Comfort Focused</h4>
            <p>Explore different comfort options</p>
          </div>
        </div>

        <div className="mt-feature">
          <span className="mt-feature-icon">▱</span>
          <div>
            <h4>Support Options</h4>
            <p>Different mattress constructions</p>
          </div>
        </div>

        <div className="mt-feature">
          <span className="mt-feature-icon">♧</span>
          <div>
            <h4>Material Choices</h4>
            <p>Explore available materials</p>
          </div>
        </div>

        <div className="mt-feature">
          <span className="mt-feature-icon">♢</span>
          <div>
            <h4>Multiple Sizes</h4>
            <p>Find a suitable size option</p>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="mt-products-section" id="mt-products">
        <div className="mt-mobile-filter-bar">
          <button onClick={() => setMobileFilterOpen(!mobileFilterOpen)}>
            <FiSliders /> Filters
          </button>
          <span>{filteredProducts.length} Products</span>
        </div>

        <aside
          className={`mt-sidebar ${
            mobileFilterOpen ? "mt-sidebar-visible" : ""
          }`}
        >
          {renderFilters()}
        </aside>

        <div className="mt-products-content">
          <div className="mt-products-heading">
            <div>
              <h2>Mattress Collection</h2>
              <p>Explore different mattress types and sizes.</p>
            </div>

            <div className="mt-sort">
              <label htmlFor="mt-sort-select">Sort by</label>
              <select
                id="mt-sort-select"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="az">Name: A to Z</option>
                <option value="za">Name: Z to A</option>
              </select>
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="mt-product-grid">
              {filteredProducts.map((product) => (
                <article className="mt-product-card" key={product.id}>
                  <div className="mt-product-image">
                    <Link to={`/product/${product.slug}`}>
                      <img
                        src={product.images?.[0]}
                        alt={product.name}
                        loading="lazy"
                      />
                    </Link>

                    <button
                      type="button"
                      className={`mt-wishlist ${
                        wishlist.includes(product.id) ? "active" : ""
                      }`}
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={`Toggle wishlist for ${product.name}`}
                    >
                      <FiHeart />
                    </button>

                    <button
                      className="mt-quick-enquiry"
                      onClick={() =>
                        openWhatsApp(
                          `Hello Tesor World, I would like to enquire about ${product.name}. Please share the details.`
                        )
                      }
                    >
                      Enquire Now <FiArrowRight />
                    </button>
                  </div>

                  <div className="mt-product-info">
                    <span>{product.type}</span>
                    <h3>{product.name}</h3>

                    <Link
                      to={`/product/${product.slug}`}
                      className="mt-view-details"
                    >
                      View Details <FiArrowRight />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-empty-state">
              <h3>No mattresses found</h3>
              <p>
                Try adjusting your filters to explore more mattress options.
              </p>
              <button onClick={clearFilters}>Clear Filters</button>
            </div>
          )}
        </div>
      </section>

      {/* COMFORT BANNER */}
      <section className="mt-comfort-banner">
        <div className="mt-comfort-image" />

        <div className="mt-comfort-content">
          <span className="mt-eyebrow">THE CRAFT OF BETTER SLEEP</span>
          <h2>Explore Comfort and Support Options</h2>

          <p>
            Discover different mattress constructions, materials
            and sizes to find an option suited to your preferences.
          </p>

          <a href="#mt-gallery" className="mt-primary-btn">
            Discover the Collection <FiArrowRight />
          </a>
        </div>
      </section>

      {/* BEDROOM GALLERY */}
      <section className="mt-gallery-section" id="mt-gallery">
        <div className="mt-section-title">
          <span />
          <h2>Beautiful Bedrooms with TESOR Mattresses</h2>
          <span />
        </div>

        <div className="mt-gallery-grid">
          {galleryImages.map((image, index) => (
            <div className="mt-gallery-image" key={image}>
              <img
                src={image}
                alt={`TESOR mattress bedroom ${index + 1}`}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CONSULTATION CTA */}
      <section className="mt-contact-cta">
        <div className="mt-contact-copy">
          <h2>Need Help Choosing the Right Mattress?</h2>

          <p>
            Contact our team to explore mattress options,
            sizes and product specifications.
          </p>
        </div>

        <div className="mt-contact-actions">
          <button
            className="mt-outline-btn"
            onClick={() =>
              openWhatsApp(
                "Hello Tesor World, I would like to talk to your team about choosing a mattress."
              )
            }
          >
            <FiPhone /> Talk to an Expert
          </button>

          <button
            className="mt-dark-btn"
            onClick={() =>
              openWhatsApp(
                "Hello Tesor World, I would like a callback regarding your mattress collection."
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
