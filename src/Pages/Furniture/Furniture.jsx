
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiHeart,
  FiChevronDown,
  FiArrowRight,
  FiPhone,
  FiCalendar,
} from "react-icons/fi";
import productData from "../ProductDetails/productData";
import "./Furniture.css";

const products = productData
  .filter((product) => product.category === "Furniture")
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
      "Living Room",
      "Bedroom",
      "Dining Room",
      "Study & Office",
      "Storage & Cabinets",
      "Accent Furniture",
    ],
  },
  {
    title: "Material",
    key: "material",
    options: [
      "Solid Wood",
      "Engineered Wood",
      "Metal",
      "Upholstered",
      "Rattan & Cane",
    ],
  },
  {
    title: "Style",
    key: "style",
    options: [
      "Modern",
      "Contemporary",
      "Traditional",
      "Classic",
      "Luxury",
      "Minimal",
    ],
  },
];

const colours = [
  { name: "White", value: "White", color: "#fffaf0" },
  { name: "Beige", value: "Beige", color: "#e8c9a2" },
  { name: "Brown", value: "Brown", color: "#765035" },
  { name: "Green", value: "Green", color: "#53613b" },
  { name: "Blue", value: "Blue", color: "#173d66" },
  { name: "Red", value: "Red", color: "#762d27" },
];

const galleryImages = [
  "/images/furniture/gallery/furniture-home-1.webp",
  "/images/furniture/gallery/furniture-home-2.webp",
  "/images/furniture/gallery/furniture-home-3.webp",
  "/images/furniture/gallery/furniture-home-4.webp",
];

const WHATSAPP_NUMBER = "";

function Furniture() {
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

  const clearFilters = () => {
    setFilters({
      category: [],
      material: [],
      style: [],
      colour: [],
    });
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

  return (
    <main className="furniture-page">

      {/* HERO */}
      <section className="furniture-hero">
        <div className="furniture-hero-content">
          <span className="furniture-kicker">
            FURNITURE COLLECTION
          </span>

          <h1>
            Furniture for
            <br />
            Beautiful Living
          </h1>

          <p>
            A curated collection of premium furniture
            that blends timeless design, lasting comfort
            and refined craftsmanship.
          </p>

          <a
            href="#furniture-products"
            className="furniture-hero-button"
          >
            Explore Collection <FiArrowRight />
          </a>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="furniture-benefits">
        <div className="furniture-benefit">
          <span className="furniture-benefit-icon">♧</span>
          <div>
            <h3>Premium Designs</h3>
            <p>Elegant, timeless and versatile</p>
          </div>
        </div>

        <div className="furniture-benefit">
          <span className="furniture-benefit-icon">▱</span>
          <div>
            <h3>Quality Craftsmanship</h3>
            <p>Thoughtfully designed furniture</p>
          </div>
        </div>

        <div className="furniture-benefit">
          <span className="furniture-benefit-icon">☷</span>
          <div>
            <h3>Customisation Options</h3>
            <p>Tailored to your space and style</p>
          </div>
        </div>

        <div className="furniture-benefit">
          <span className="furniture-benefit-icon">⌂</span>
          <div>
            <h3>For Every Space</h3>
            <p>Living, dining, bedroom, office and more</p>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section
        className="furniture-products"
        id="furniture-products"
      >
        <aside className="furniture-sidebar">
          <h2>Filter Products</h2>

          {filterGroups.map((group) => (
            <div className="furniture-filter-group" key={group.key}>
              <h3>{group.title}</h3>
              <FiChevronDown className="furniture-filter-chevron" />

              {group.options.map((option) => (
                <label
                  className="furniture-filter-option"
                  key={option}
                >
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

          <div className="furniture-filter-group">
            <h3>Colour</h3>
            <FiChevronDown className="furniture-filter-chevron" />

            <div className="furniture-colours">
              {colours.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  title={item.name}
                  aria-label={`Filter by ${item.name}`}
                  className={`furniture-colour ${
                    filters.colour.includes(item.value) ? "selected" : ""
                  }`}
                  style={{ background: item.color }}
                  onClick={() => toggleFilter("colour", item.value)}
                />
              ))}

              <button
                type="button"
                className="furniture-colour-clear"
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
            className="furniture-clear"
            onClick={clearFilters}
            type="button"
          >
            Clear all filters
          </button>
        </aside>

        <div className="furniture-product-content">
          <div className="furniture-product-heading">
            <div>
              <h2>Furniture Collection</h2>
              <p>{filteredProducts.length} products</p>
            </div>

            <label className="furniture-sort">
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

          <div className="furniture-grid">
            {filteredProducts.map((product) => (
              <article className="furniture-card" key={product.id}>
                <div className="furniture-card-image">
                  <Link to={`/product/${product.slug}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />
                  </Link>

                  <button
                    type="button"
                    className={`furniture-heart ${
                      wishlist.includes(product.id) ? "active" : ""
                    }`}
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={`Add ${product.name} to wishlist`}
                  >
                    <FiHeart />
                  </button>
                </div>

                <h3>{product.name}</h3>

                <Link
                  to={`/product/${product.slug}`}
                  className="furniture-view-details"
                >
                  View Details <FiArrowRight />
                </Link>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <p className="furniture-empty">
              No furniture matches your selected filters.
            </p>
          )}
        </div>
      </section>

      {/* CRAFTSMANSHIP BANNER */}
      <section className="furniture-craft-banner">
        <div className="furniture-craft-image" />

        <div className="furniture-craft-content">
          <span className="furniture-kicker">
            THE ART OF FURNITURE
          </span>

          <h2>
            Crafted to
            <br />
            Elevate Everyday Living
          </h2>

          <p>
            Thoughtfully designed furniture that brings
            beauty, function and character to your home.
          </p>

          <button
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to know more about your furniture collection and craftsmanship."
              )
            }
          >
            Discover Our Craftsmanship <FiArrowRight />
          </button>
        </div>
      </section>

      {/* GALLERY */}
      <section className="furniture-gallery">
        <div className="furniture-gallery-title">
          <span />
          <h2>Furniture in Beautiful Homes</h2>
          <span />
        </div>

        <div className="furniture-gallery-grid">
          {galleryImages.map((image, index) => (
            <div className="furniture-gallery-item" key={image}>
              <img
                src={image}
                alt={`Furniture interior inspiration ${index + 1}`}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CONSULTATION */}
      <section className="furniture-help">
        <div className="furniture-help-copy">
          <h2>Need Help Choosing Furniture?</h2>
          <p>
            Our design experts can help you find the perfect
            furniture for your space, style and lifestyle.
          </p>
        </div>

        <div className="furniture-help-actions">
          <button
            className="furniture-expert-button"
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to talk to an expert about choosing furniture."
              )
            }
          >
            <FiPhone /> Talk to an Expert
          </button>

          <button
            className="furniture-callback-button"
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to request a call back about furniture."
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

export default Furniture;
