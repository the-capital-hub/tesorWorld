
import React, { useMemo, useState } from "react";
import {
  FiHeart,
  FiChevronDown,
  FiArrowRight,
  FiPhone,
  FiCalendar,
  FiSliders,
} from "react-icons/fi";
import "./Mattress.css";

const products = [
  {
    id: 1,
    name: "Memory Foam Mattress",
    type: "Memory Foam",
    size: "Queen",
    firmness: "Medium",
    material: "Memory Foam",
    image: "/images/mattress/products/memory-foam-mattress.webp",
  },
  {
    id: 2,
    name: "Orthopedic Mattress",
    type: "Orthopedic",
    size: "King",
    firmness: "Firm",
    material: "Memory Foam",
    image: "/images/mattress/products/orthopedic-mattress.webp",
  },
  {
    id: 3,
    name: "Latex Mattress",
    type: "Latex",
    size: "Queen",
    firmness: "Medium",
    material: "Natural Latex",
    image: "/images/mattress/products/latex-mattress.webp",
  },
  {
    id: 4,
    name: "Pocket Spring Mattress",
    type: "Pocket Spring",
    size: "King",
    firmness: "Medium",
    material: "Pocket Spring",
    image: "/images/mattress/products/pocket-spring-mattress.webp",
  },
  {
    id: 5,
    name: "Bonnell Spring Mattress",
    type: "Bonnell Spring",
    size: "Double",
    firmness: "Firm",
    material: "Bonnell Spring",
    image: "/images/mattress/products/bonnell-spring-mattress.webp",
  },
  {
    id: 6,
    name: "Hybrid Mattress",
    type: "Hybrid",
    size: "Queen",
    firmness: "Medium",
    material: "Hybrid",
    image: "/images/mattress/products/hybrid-mattress.webp",
  },
  {
    id: 7,
    name: "Luxury Pillow Top Mattress",
    type: "Pillow Top",
    size: "King",
    firmness: "Soft",
    material: "Pocket Spring",
    image: "/images/mattress/products/pillow-top-mattress.webp",
  },
  {
    id: 8,
    name: "Comfort Mattress",
    type: "Comfort Mattress",
    size: "Single",
    firmness: "Medium",
    material: "Memory Foam",
    image: "/images/mattress/products/comfort-mattress.webp",
  },
];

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
    options: [
      "Single",
      "Double",
      "Queen",
      "King",
      "Custom Size",
    ],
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

const WHATSAPP_NUMBER = ""; // Add number with country code, e.g. 919876543210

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
      alert("Please add your WhatsApp number in Mattress.jsx");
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
            Premium mattresses crafted for exceptional comfort,
            proper support and healthier, more restful sleep.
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
            <h4>Superior Comfort</h4>
            <p>Relaxing sleep, every night</p>
          </div>
        </div>

        <div className="mt-feature">
          <span className="mt-feature-icon">▱</span>
          <div>
            <h4>Body Support</h4>
            <p>Proper spine alignment</p>
          </div>
        </div>

        <div className="mt-feature">
          <span className="mt-feature-icon">♧</span>
          <div>
            <h4>Luxury Materials</h4>
            <p>Premium, breathable and durable</p>
          </div>
        </div>

        <div className="mt-feature">
          <span className="mt-feature-icon">♢</span>
          <div>
            <h4>Long Lasting Performance</h4>
            <p>Designed for years of comfort</p>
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
              <p>Discover comfort designed around your sleep.</p>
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
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />

                    <button
                      className={`mt-wishlist ${
                        wishlist.includes(product.id) ? "active" : ""
                      }`}
                      onClick={() => toggleWishlist(product.id)}
                      aria-label="Toggle wishlist"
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
                    <button
                      onClick={() =>
                        openWhatsApp(
                          `Hello Tesor World, please share more details about ${product.name}.`
                        )
                      }
                    >
                      View Details <FiArrowRight />
                    </button>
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
          <h2>Advanced Comfort Meets Lasting Support</h2>
          <p>
            Expertly designed with premium materials and modern
            technology to give you the perfect balance of comfort,
            support and durability.
          </p>
          <a href="#mt-gallery" className="mt-primary-btn">
            Discover the Difference <FiArrowRight />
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
            Our sleep experts can help you find the perfect mattress
            for your comfort, health and lifestyle.
          </p>
        </div>

        <div className="mt-contact-actions">
          <button
            className="mt-outline-btn"
            onClick={() =>
              openWhatsApp(
                "Hello Tesor World, I would like to talk to an expert about choosing a mattress."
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
