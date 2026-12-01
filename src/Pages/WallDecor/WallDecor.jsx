
import { useMemo, useState } from "react";
import {
  FiHeart,
  FiChevronDown,
  FiArrowRight,
  FiPhone,
  FiCalendar,
} from "react-icons/fi";
import "./WallDecor.css";

const products = [
  {
    id: 301,
    name: "Sunburst Wall Mirror",
    category: "Wall Mirrors",
    material: "Metal",
    style: "Modern",
    color: "Gold",
    image: "/images/wall-decor/products/sunburst-mirror.webp",
  },
  {
    id: 302,
    name: "Metal Leaf Wall Art",
    category: "Wall Art",
    material: "Metal",
    style: "Contemporary",
    color: "Gold",
    image: "/images/wall-decor/products/metal-leaf-art.webp",
  },
  {
    id: 303,
    name: "Classic Wall Clock",
    category: "Wall Clocks",
    material: "Metal",
    style: "Minimal",
    color: "Brown",
    image: "/images/wall-decor/products/classic-wall-clock.webp",
  },
  {
    id: 304,
    name: "Buddha Wall Sculpture",
    category: "Wall Sculptures",
    material: "Resin",
    style: "Traditional",
    color: "Gold",
    image: "/images/wall-decor/products/buddha-sculpture.webp",
  },
  {
    id: 305,
    name: "Abstract Wall Accent",
    category: "Wall Accents",
    material: "Metal",
    style: "Contemporary",
    color: "Gold",
    image: "/images/wall-decor/products/abstract-wall-accent.webp",
  },
  {
    id: 306,
    name: "Carved Wooden Panel",
    category: "Wall Art",
    material: "Wood",
    style: "Traditional",
    color: "Brown",
    image: "/images/wall-decor/products/wooden-wall-panel.webp",
  },
  {
    id: 307,
    name: "Flying Birds Wall Art",
    category: "Wall Accents",
    material: "Metal",
    style: "Modern",
    color: "Gold",
    image: "/images/wall-decor/products/flying-birds-art.webp",
  },
  {
    id: 308,
    name: "Designer Wall Mirror",
    category: "Wall Mirrors",
    material: "Glass",
    style: "Luxury",
    color: "Gold",
    image: "/images/wall-decor/products/designer-mirror.webp",
  },
];

const filterGroups = [
  {
    title: "Category",
    key: "category",
    options: [
      "Wall Art",
      "Wall Mirrors",
      "Wall Clocks",
      "Wall Sculptures",
      "Wall Accents",
    ],
  },
  {
    title: "Material",
    key: "material",
    options: ["Metal", "Wood", "Resin", "Glass", "Ceramic"],
  },
  {
    title: "Style",
    key: "style",
    options: ["Modern", "Contemporary", "Traditional", "Minimal", "Luxury"],
  },
];

const colorOptions = [
  { name: "Ivory", value: "Ivory", color: "#fff8ec" },
  { name: "Gold", value: "Gold", color: "#d8a63f" },
  { name: "Silver", value: "Silver", color: "#aaa9a4" },
  { name: "Green", value: "Green", color: "#4c6030" },
  { name: "Blue", value: "Blue", color: "#203b58" },
  { name: "Brown", value: "Brown", color: "#75401f" },
];

const galleryImages = [
  "/images/wall-decor/gallery/wall-decor-home-1.webp",
  "/images/wall-decor/gallery/wall-decor-home-2.webp",
  "/images/wall-decor/gallery/wall-decor-home-3.webp",
  "/images/wall-decor/gallery/wall-decor-home-4.webp",
];

const WHATSAPP_NUMBER = ""; // Add verified business WhatsApp number

function WallDecor() {
  const [filters, setFilters] = useState({
    category: [],
    material: [],
    style: [],
    color: [],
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
      Object.entries(filters).every(([key, selected]) =>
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
    <main className="wall-decor-page">

      {/* HERO */}
      <section className="wall-decor-hero">
        <div className="wall-decor-hero-content">
          <span className="wall-decor-kicker">
            WALL DÉCOR COLLECTION
          </span>

          <h1>
            Elevate Your
            <br />
            Walls with Art
          </h1>

          <p>
            A curated collection of wall décor, mirrors,
            clocks and artistic accents that bring character
            and elegance to your home.
          </p>

          <a href="#wall-decor-products" className="wall-decor-hero-button">
            Explore Collection <FiArrowRight />
          </a>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="wall-decor-trust">
        <div className="wall-decor-trust-item">
          <span className="wall-decor-trust-icon">◇</span>
          <div>
            <h3>Artistic Designs</h3>
            <p>Unique and timeless pieces</p>
          </div>
        </div>

        <div className="wall-decor-trust-item">
          <span className="wall-decor-trust-icon">▱</span>
          <div>
            <h3>Premium Materials</h3>
            <p>Metal, wood, resin and more</p>
          </div>
        </div>

        <div className="wall-decor-trust-item">
          <span className="wall-decor-trust-icon">♧</span>
          <div>
            <h3>Lasting Durability</h3>
            <p>Crafted for long term beauty</p>
          </div>
        </div>

        <div className="wall-decor-trust-item">
          <span className="wall-decor-trust-icon">⌂</span>
          <div>
            <h3>Enhances Every Space</h3>
            <p>Living rooms, bedrooms and hallways</p>
          </div>
        </div>
      </section>

      {/* PRODUCT SECTION */}
      <section
        className="wall-decor-products"
        id="wall-decor-products"
      >
        <aside className="wall-decor-filter-sidebar">
          <h2>Filter Products</h2>

          {filterGroups.map((group) => (
            <div className="wall-decor-filter-group" key={group.key}>
              <h3>{group.title}</h3>
              <FiChevronDown className="wall-decor-filter-chevron" />

              {group.options.map((option) => (
                <label
                  className="wall-decor-filter-option"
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

          <div className="wall-decor-filter-group wall-decor-color-group">
            <h3>Color</h3>
            <FiChevronDown className="wall-decor-filter-chevron" />

            <div className="wall-decor-color-options">
              {colorOptions.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  title={item.name}
                  aria-label={`Filter by ${item.name}`}
                  className={`wall-decor-color-swatch ${
                    filters.color.includes(item.value) ? "selected" : ""
                  }`}
                  style={{ background: item.color }}
                  onClick={() => toggleFilter("color", item.value)}
                />
              ))}

              <button
                type="button"
                className="wall-decor-color-clear"
                title="Clear color filters"
                onClick={() =>
                  setFilters((current) => ({ ...current, color: [] }))
                }
              >
                +
              </button>
            </div>
          </div>

          <button
            className="wall-decor-clear-filter"
            onClick={() =>
              setFilters({
                category: [],
                material: [],
                style: [],
                color: [],
              })
            }
          >
            Clear all filters
          </button>
        </aside>

        <div className="wall-decor-product-content">
          <div className="wall-decor-product-heading">
            <h2>Wall Décor Collection</h2>

            <label className="wall-decor-sort">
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

          <div className="wall-decor-product-grid">
            {filteredProducts.map((product) => (
              <article
                className="wall-decor-product-card"
                key={product.id}
              >
                <div className="wall-decor-product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />

                  <button
                    type="button"
                    className={`wall-decor-heart ${
                      wishlist.includes(product.id) ? "active" : ""
                    }`}
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={`Add ${product.name} to wishlist`}
                  >
                    <FiHeart />
                  </button>
                </div>

                <h3>{product.name}</h3>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <p className="wall-decor-no-products">
              No products match your selected filters.
            </p>
          )}
        </div>
      </section>

      {/* WALL STYLING BANNER */}
      <section className="wall-decor-styling-banner">
        <div className="wall-decor-styling-image" />

        <div className="wall-decor-styling-content">
          <span className="wall-decor-kicker">
            WALL STYLING INSPIRATION
          </span>

          <h2>
            Transform Your
            <br />
            Walls Beautifully
          </h2>

          <p>
            Discover statement pieces and elegant accents
            to create walls that reflect your unique style.
          </p>

          <button
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to explore wall styling ideas and your wall décor collection."
              )
            }
          >
            Explore Wall Styling <FiArrowRight />
          </button>
        </div>
      </section>

      {/* GALLERY */}
      <section className="wall-decor-gallery">
        <div className="wall-decor-gallery-title">
          <span />
          <h2>Wall Décor in Beautiful Homes</h2>
          <span />
        </div>

        <div className="wall-decor-gallery-grid">
          {galleryImages.map((image, index) => (
            <div className="wall-decor-gallery-item" key={image}>
              <img
                src={image}
                alt={`Wall décor interior inspiration ${index + 1}`}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CONSULTATION */}
      <section className="wall-decor-help">
        <div className="wall-decor-help-copy">
          <h2>Need Help Choosing Wall Décor?</h2>
          <p>
            Our experts can help you select the perfect wall art,
            mirror, clock or accent piece for your space.
          </p>
        </div>

        <div className="wall-decor-help-actions">
          <button
            className="wall-decor-expert-button"
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to talk to an expert about choosing wall décor."
              )
            }
          >
            <FiPhone /> Talk to an Expert
          </button>

          <button
            className="wall-decor-callback-button"
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to request a call back about your wall décor collection."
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

export default WallDecor;
