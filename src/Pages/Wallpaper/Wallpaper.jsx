import { useMemo, useState } from "react";
import {
  FiHeart,
  FiChevronDown,
  FiArrowRight,
  FiPhone,
  FiCalendar,
  FiEye,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import productData from "../ProductDetails/productData";
import "./Wallpaper.css";

const products = productData
  .filter((product) => product.category === "Wallpaper")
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
      "Floral",
      "Geometric",
      "Textured",
      "Abstract",
      "Nature & Botanical",
      "Classic & Damask",
      "Kids & Nursery",
      "Custom Wallpapers",
    ],
  },
  {
    title: "Material",
    key: "material",
    options: ["Non-Woven", "Vinyl", "Fabric", "Paper", "Textured", "Metallic"],
  },
  {
    title: "Style",
    key: "style",
    options: ["Modern", "Contemporary", "Classic", "Traditional", "Luxury"],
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
  "/images/wallpaper/gallery/wallpaper-home-1.webp",
  "/images/wallpaper/gallery/wallpaper-home-2.webp",
  "/images/wallpaper/gallery/wallpaper-home-3.webp",
  "/images/wallpaper/gallery/wallpaper-home-4.webp",
];

const WHATSAPP_NUMBER = "";

function Wallpaper() {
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
    <main className="wallpaper-page">

      {/* HERO */}
      <section className="wallpaper-hero">
        <div className="wallpaper-hero-content">
          <span className="wallpaper-kicker">
            WALLPAPER COLLECTION
          </span>

          <h1>
            Transform Your
            <br />
            Walls with Elegance
          </h1>

          <p>
            A curated range of premium wallpapers
            that add texture, colour and personality
            to every space.
          </p>

          <a href="#wallpaper-products" className="wallpaper-hero-button">
            Explore Collection <FiArrowRight />
          </a>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="wallpaper-benefits">
        <div className="wallpaper-benefit">
          <span className="wallpaper-benefit-icon">◇</span>
          <div>
            <h3>Premium Materials</h3>
            <p>Durable, safe and long-lasting</p>
          </div>
        </div>

        <div className="wallpaper-benefit">
          <span className="wallpaper-benefit-icon">▱</span>
          <div>
            <h3>Diverse Designs</h3>
            <p>From subtle to statement styles</p>
          </div>
        </div>

        <div className="wallpaper-benefit">
          <span className="wallpaper-benefit-icon">↗</span>
          <div>
            <h3>Custom Size Options</h3>
            <p>Perfect fit for every wall</p>
          </div>
        </div>

        <div className="wallpaper-benefit">
          <span className="wallpaper-benefit-icon">⌂</span>
          <div>
            <h3>For Every Space</h3>
            <p>Living, bedroom, dining, office and more</p>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section
        className="wallpaper-products"
        id="wallpaper-products"
      >
        <aside className="wallpaper-sidebar">
          <h2>Filter Products</h2>

          {filterGroups.map((group) => (
            <div className="wallpaper-filter-group" key={group.key}>
              <h3>{group.title}</h3>
              <FiChevronDown className="wallpaper-filter-chevron" />

              {group.options.map((option) => (
                <label className="wallpaper-filter-option" key={option}>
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

          <div className="wallpaper-filter-group">
            <h3>Colour</h3>
            <FiChevronDown className="wallpaper-filter-chevron" />

            <div className="wallpaper-colours">
              {colourOptions.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  title={item.name}
                  aria-label={`Filter by ${item.name}`}
                  className={`wallpaper-colour ${
                    filters.colour.includes(item.value) ? "selected" : ""
                  }`}
                  style={{ background: item.color }}
                  onClick={() => toggleFilter("colour", item.value)}
                />
              ))}

              <button
                type="button"
                className="wallpaper-colour-clear"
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
            className="wallpaper-clear"
            onClick={clearFilters}
          >
            Clear all filters
          </button>
        </aside>

        <div className="wallpaper-product-content">
          <div className="wallpaper-product-heading">
            <div>
              <h2>Wallpaper Collection</h2>
              <p>{filteredProducts.length} products available</p>
            </div>

            <label className="wallpaper-sort">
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

          <div className="wallpaper-grid">
            {filteredProducts.map((product) => (
              <article className="wallpaper-card" key={product.id}>
                <div className="wallpaper-card-image">
                  <Link to={`/product/${product.slug}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />
                  </Link>

                  <button
                    type="button"
                    className={`wallpaper-heart ${
                      wishlist.includes(product.id) ? "active" : ""
                    }`}
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={`Add ${product.name} to wishlist`}
                  >
                    <FiHeart />
                  </button>
                </div>

                <div className="wallpaper-card-info">
                  <span className="wallpaper-product-category">
                    {product.category}
                  </span>

                  <h3>{product.name}</h3>

                  <Link
                    to={`/product/${product.slug}`}
                    className="wallpaper-view-details"
                  >
                    View Details <FiEye />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <p className="wallpaper-empty">
              No wallpapers match your selected filters.
            </p>
          )}
        </div>
      </section>

      {/* PROMOTIONAL BANNER */}
      <section className="wallpaper-craft-banner">
        <div className="wallpaper-craft-image" />

        <div className="wallpaper-craft-content">
          <span className="wallpaper-kicker">
            THE ART OF WALLPAPER
          </span>

          <h2>
            Designs that
            <br />
            Bring Your Walls to Life
          </h2>

          <p>
            From sophisticated textures to artistic patterns,
            our wallpapers create a lasting impression in every home.
          </p>

          <button
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to explore your wallpaper designs and collection."
              )
            }
          >
            Discover the Designs <FiArrowRight />
          </button>
        </div>
      </section>

      {/* GALLERY */}
      <section className="wallpaper-gallery">
        <div className="wallpaper-gallery-title">
          <span />
          <h2>Wallpaper in Beautiful Homes</h2>
          <span />
        </div>

        <div className="wallpaper-gallery-grid">
          {galleryImages.map((image, index) => (
            <div className="wallpaper-gallery-item" key={image}>
              <img
                src={image}
                alt={`Wallpaper interior inspiration ${index + 1}`}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CONSULTATION */}
      <section className="wallpaper-help">
        <div className="wallpaper-help-copy">
          <h2>Need Help Choosing Wallpaper?</h2>
          <p>
            Our design experts can help you find the perfect wallpaper
            for your space, style and wall type.
          </p>
        </div>

        <div className="wallpaper-help-actions">
          <button
            className="wallpaper-expert-button"
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to talk to an expert about choosing wallpaper."
              )
            }
          >
            <FiPhone /> Talk to an Expert
          </button>

          <button
            className="wallpaper-callback-button"
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to request a call back about wallpaper."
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

export default Wallpaper;