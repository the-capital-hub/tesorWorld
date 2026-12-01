import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiHeart,
  FiChevronDown,
  FiArrowRight,
  FiPhone,
  FiCalendar,
  FiEye,
} from "react-icons/fi";
import productData from "../ProductDetails/productData";
import "./Tableware.css";

const products = productData
  .filter((product) => product.category === "Tableware")
  .map((product) => ({
    ...product,
    ...product.filters,
    image: product.images?.[0],
  }));

const filterGroups = [
  {
    title: "Category",
    key: "category",
    options: [
      "Dinner Sets",
      "Plates",
      "Bowls",
      "Serveware",
      "Tea & Coffee Sets",
      "Glassware",
      "Cutlery",
      "Accessories",
    ],
  },
  {
    title: "Material",
    key: "material",
    options: [
      "Bone China",
      "Porcelain",
      "Ceramic",
      "Stoneware",
      "Glass",
      "Stainless Steel",
      "Metal",
    ],
  },
  {
    title: "Style",
    key: "style",
    options: ["Modern", "Contemporary", "Traditional", "Classic", "Luxury"],
  },
];

const colourOptions = [
  { name: "White", value: "White", color: "#fffaf0" },
  { name: "Beige", value: "Beige", color: "#e8c9a2" },
  { name: "Brown", value: "Brown", color: "#765035" },
  { name: "Green", value: "Green", color: "#53613b" },
  { name: "Blue", value: "Blue", color: "#173d66" },
  { name: "Red", value: "Red", color: "#762d27" },
  { name: "Gold", value: "Gold", color: "#c69a36" },
];

const galleryImages = [
  "/images/tableware/gallery/tableware-home-1.webp",
  "/images/tableware/gallery/tableware-home-2.webp",
  "/images/tableware/gallery/tableware-home-3.webp",
  "/images/tableware/gallery/tableware-home-4.webp",
];

const WHATSAPP_NUMBER = ""; // Add verified business WhatsApp number

function Tableware() {
  const [filters, setFilters] = useState({
    category: [],
    material: [],
    style: [],
    colour: [],
  });

  const [sort, setSort] = useState("featured");

  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("tesorWishlist")) || [];
    } catch {
      return [];
    }
  });

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) =>
      Object.entries(filters).every(
        ([key, selected]) =>
          selected.length === 0 || selected.includes(product[key])
      )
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

  const toggleFilter = (key, value) => {
    setFilters((current) => ({
      ...current,
      [key]: current[key].includes(value)
        ? current[key].filter((item) => item !== value)
        : [...current[key], value],
    }));
  };

  const toggleWishlist = (id) => {
    setWishlist((current) => {
      const updated = current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id];

      localStorage.setItem("tesorWishlist", JSON.stringify(updated));
      window.dispatchEvent(new Event("tesorWishlistUpdated"));

      return updated;
    });
  };

  const sendEnquiry = (message) => {
    const phone = WHATSAPP_NUMBER.replace(/\D/g, "");

    const url = phone
      ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
      : `https://wa.me/?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  const clearFilters = () => {
    setFilters({
      category: [],
      material: [],
      style: [],
      colour: [],
    });
  };

  return (
    <main className="tableware-page">

      {/* HERO */}
      <section className="tableware-hero">
        <div className="tableware-hero-content">
          <span className="tableware-kicker">
            TABLEWARE COLLECTION
          </span>

          <h1>
            Elevate Your
            <br />
            Dining Experience
          </h1>

          <p>
            A curated range of premium tableware
            that brings elegance, warmth and
            refinement to every meal.
          </p>

          <a href="#tableware-products" className="tableware-hero-button">
            Explore Collection <FiArrowRight />
          </a>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="tableware-benefits">
        <div className="tableware-benefit">
          <span className="tableware-benefit-icon">▱</span>
          <div>
            <h3>Premium Quality</h3>
            <p>Durable, safe and long-lasting</p>
          </div>
        </div>

        <div className="tableware-benefit">
          <span className="tableware-benefit-icon">◇</span>
          <div>
            <h3>Elegant Designs</h3>
            <p>Timeless and versatile styles</p>
          </div>
        </div>

        <div className="tableware-benefit">
          <span className="tableware-benefit-icon">☷</span>
          <div>
            <h3>Curated Collections</h3>
            <p>For everyday and special occasions</p>
          </div>
        </div>

        <div className="tableware-benefit">
          <span className="tableware-benefit-icon">⌂</span>
          <div>
            <h3>Complete Dining Solutions</h3>
            <p>Dinnerware, serveware, glassware and more</p>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section
        className="tableware-products"
        id="tableware-products"
      >
        <aside className="tableware-sidebar">
          <h2>Filter Products</h2>

          {filterGroups.map((group) => (
            <div className="tableware-filter-group" key={group.key}>
              <h3>{group.title}</h3>
              <FiChevronDown className="tableware-filter-chevron" />

              {group.options.map((option) => (
                <label className="tableware-filter-option" key={option}>
                  <input
                    type="checkbox"
                    checked={filters[group.key].includes(option)}
                    onChange={() => toggleFilter(group.key, option)}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          ))}

          <div className="tableware-filter-group">
            <h3>Colour</h3>
            <FiChevronDown className="tableware-filter-chevron" />

            <div className="tableware-colours">
              {colourOptions.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  title={item.name}
                  aria-label={`Filter by ${item.name}`}
                  className={`tableware-colour ${
                    filters.colour.includes(item.value) ? "selected" : ""
                  }`}
                  style={{ background: item.color }}
                  onClick={() => toggleFilter("colour", item.value)}
                />
              ))}

              <button
                type="button"
                className="tableware-colour-clear"
                onClick={() =>
                  setFilters((current) => ({
                    ...current,
                    colour: [],
                  }))
                }
                aria-label="Clear colour filter"
              >
                +
              </button>
            </div>
          </div>

          <button
            className="tableware-clear"
            onClick={clearFilters}
          >
            Clear all filters
          </button>
        </aside>

        <div className="tableware-product-content">
          <div className="tableware-product-heading">
            <div>
              <h2>Tableware Collection</h2>
              <p>{filteredProducts.length} products available</p>
            </div>

            <label className="tableware-sort">
              <span>Sort by</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="az">Name: A to Z</option>
                <option value="za">Name: Z to A</option>
              </select>
            </label>
          </div>

          <div className="tableware-grid">
            {filteredProducts.map((product) => (
              <article className="tableware-card" key={product.id}>
                <div className="tableware-card-image">
                  <Link to={`/product/${product.slug}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />
                  </Link>

                  <button
                    type="button"
                    className={`tableware-heart ${
                      wishlist.includes(product.id) ? "active" : ""
                    }`}
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={`Add ${product.name} to wishlist`}
                  >
                    <FiHeart />
                  </button>
                </div>

                <div className="tableware-card-info">
                  <span className="tableware-product-category">
                    {product.category}
                  </span>

                  <h3>{product.name}</h3>

                  <Link
                    to={`/product/${product.slug}`}
                    className="tableware-view-details"
                  >
                    View Details <FiEye />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <p className="tableware-empty">
              No tableware matches your selected filters.
            </p>
          )}
        </div>
      </section>

      {/* DINING PROMOTIONAL BANNER */}
      <section className="tableware-craft-banner">
        <div className="tableware-craft-image" />

        <div className="tableware-craft-content">
          <span className="tableware-kicker">
            THE ART OF DINING
          </span>

          <h2>
            Finely Crafted
            <br />
            Tableware for
            <br />
            Memorable Gatherings
          </h2>

          <p>
            From intimate meals to grand celebrations,
            discover tableware that makes every table special.
          </p>

          <button
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to explore your premium tableware collection."
              )
            }
          >
            Discover the Collection <FiArrowRight />
          </button>
        </div>
      </section>

      {/* GALLERY */}
      <section className="tableware-gallery">
        <div className="tableware-gallery-title">
          <span />
          <h2>Tableware in Beautiful Homes</h2>
          <span />
        </div>

        <div className="tableware-gallery-grid">
          {galleryImages.map((image, index) => (
            <div className="tableware-gallery-item" key={image}>
              <img
                src={image}
                alt={`Tableware dining inspiration ${index + 1}`}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CONSULTATION */}
      <section className="tableware-help">
        <div className="tableware-help-copy">
          <h2>Need Help Choosing Tableware?</h2>
          <p>
            Our experts can help you select the right tableware
            for your home, occasions and gifting needs.
          </p>
        </div>

        <div className="tableware-help-actions">
          <button
            className="tableware-expert-button"
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to talk to an expert about choosing tableware."
              )
            }
          >
            <FiPhone /> Talk to an Expert
          </button>

          <button
            className="tableware-callback-button"
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to request a call back about tableware."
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

export default Tableware;