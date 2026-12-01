
import { useMemo, useState } from "react";
import {
  FiHeart,
  FiChevronDown,
  FiArrowRight,
  FiPhone,
  FiCalendar,
} from "react-icons/fi";
import "./Paintings.css";

const products = [
  {
    id: 1001,
    name: "Nature & Landscape",
    category: "Nature & Landscape",
    medium: "Oil on Canvas",
    style: "Traditional",
    colour: "Green",
    image: "/images/paintings/products/nature-landscape.webp",
  },
  {
    id: 1002,
    name: "Abstract Art",
    category: "Abstract",
    medium: "Mixed Media",
    style: "Contemporary",
    colour: "Blue",
    image: "/images/paintings/products/abstract-art.webp",
  },
  {
    id: 1003,
    name: "Modern Art",
    category: "Modern Art",
    medium: "Acrylic on Canvas",
    style: "Modern",
    colour: "Orange",
    image: "/images/paintings/products/modern-art.webp",
  },
  {
    id: 1004,
    name: "Traditional Art",
    category: "Traditional Art",
    medium: "Mixed Media",
    style: "Traditional",
    colour: "Red",
    image: "/images/paintings/products/traditional-art.webp",
  },
  {
    id: 1005,
    name: "Spiritual & Religious",
    category: "Spiritual & Religious",
    medium: "Oil on Canvas",
    style: "Traditional",
    colour: "Gold",
    image: "/images/paintings/products/spiritual-art.webp",
  },
  {
    id: 1006,
    name: "Animal & Wildlife",
    category: "Animal & Wildlife",
    medium: "Watercolour",
    style: "Classic",
    colour: "Green",
    image: "/images/paintings/products/wildlife-art.webp",
  },
  {
    id: 1007,
    name: "Indian Art",
    category: "Indian Art",
    medium: "Acrylic on Canvas",
    style: "Traditional",
    colour: "Orange",
    image: "/images/paintings/products/indian-art.webp",
  },
  {
    id: 1008,
    name: "Custom Paintings",
    category: "Custom Paintings",
    medium: "Mixed Media",
    style: "Luxury",
    colour: "Blue",
    image: "/images/paintings/products/custom-painting.webp",
  },
];

const filterGroups = [
  {
    title: "Category",
    key: "category",
    options: [
      "Nature & Landscape",
      "Abstract",
      "Modern Art",
      "Traditional Art",
      "Spiritual & Religious",
      "Animal & Wildlife",
      "Indian Art",
      "Custom Paintings",
    ],
  },
  {
    title: "Medium",
    key: "medium",
    options: [
      "Oil on Canvas",
      "Acrylic on Canvas",
      "Watercolour",
      "Mixed Media",
      "Textured Art",
      "Digital Print",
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
    ],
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
  { name: "Orange", value: "Orange", color: "#c87932" },
];

const galleryImages = [
  "/images/paintings/gallery/painting-home-1.webp",
  "/images/paintings/gallery/painting-home-2.webp",
  "/images/paintings/gallery/painting-home-3.webp",
  "/images/paintings/gallery/painting-home-4.webp",
];

const WHATSAPP_NUMBER = ""; // Add verified business WhatsApp number

function Paintings() {
  const [filters, setFilters] = useState({
    category: [],
    medium: [],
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
    <main className="paintings-page">

      {/* HERO */}
      <section className="paintings-hero">
        <div className="paintings-hero-content">
          <span className="paintings-kicker">
            PAINTINGS COLLECTION
          </span>

          <h1>
            Bring Art &
            <br />
            Expression to
            <br />
            Your Home
          </h1>

          <p>
            A curated range of exquisite paintings
            that add character, culture and timeless
            beauty to every space.
          </p>

          <a href="#paintings-products" className="paintings-hero-button">
            Explore Collection <FiArrowRight />
          </a>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="paintings-benefits">
        <div className="paintings-benefit">
          <span className="paintings-benefit-icon">◇</span>
          <div>
            <h3>Museum Quality Art</h3>
            <p>Premium materials and finishes</p>
          </div>
        </div>

        <div className="paintings-benefit">
          <span className="paintings-benefit-icon">▱</span>
          <div>
            <h3>Diverse Art Styles</h3>
            <p>From traditional to contemporary</p>
          </div>
        </div>

        <div className="paintings-benefit">
          <span className="paintings-benefit-icon">✦</span>
          <div>
            <h3>Handcrafted & Curated</h3>
            <p>Artworks selected for your interiors</p>
          </div>
        </div>

        <div className="paintings-benefit">
          <span className="paintings-benefit-icon">⌂</span>
          <div>
            <h3>Perfect for Every Space</h3>
            <p>Living, bedroom, office, hallway and more</p>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section
        className="paintings-products"
        id="paintings-products"
      >
        <aside className="paintings-sidebar">
          <h2>Filter Products</h2>

          {filterGroups.map((group) => (
            <div className="paintings-filter-group" key={group.key}>
              <h3>{group.title}</h3>
              <FiChevronDown className="paintings-filter-chevron" />

              {group.options.map((option) => (
                <label className="paintings-filter-option" key={option}>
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

          <div className="paintings-filter-group">
            <h3>Colour</h3>
            <FiChevronDown className="paintings-filter-chevron" />

            <div className="paintings-colours">
              {colourOptions.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  title={item.name}
                  aria-label={`Filter by ${item.name}`}
                  className={`paintings-colour ${
                    filters.colour.includes(item.value) ? "selected" : ""
                  }`}
                  style={{ background: item.color }}
                  onClick={() => toggleFilter("colour", item.value)}
                />
              ))}

              <button
                type="button"
                className="paintings-colour-clear"
                onClick={() =>
                  setFilters((current) => ({ ...current, colour: [] }))
                }
                aria-label="Clear colour filter"
              >
                +
              </button>
            </div>
          </div>

          <button
            className="paintings-clear"
            onClick={() =>
              setFilters({
                category: [],
                medium: [],
                style: [],
                colour: [],
              })
            }
          >
            Clear all filters
          </button>
        </aside>

        <div className="paintings-product-content">
          <div className="paintings-product-heading">
            <h2>Paintings Collection</h2>

            <label className="paintings-sort">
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

          <div className="paintings-grid">
            {filteredProducts.map((product) => (
              <article className="paintings-card" key={product.id}>
                <div className="paintings-card-image">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />

                  <button
                    type="button"
                    className={`paintings-heart ${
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
            <p className="paintings-empty">
              No paintings match your selected filters.
            </p>
          )}
        </div>
      </section>

      {/* ART PROMOTIONAL BANNER */}
      <section className="paintings-craft-banner">
        <div className="paintings-craft-image" />

        <div className="paintings-craft-content">
          <span className="paintings-kicker">
            THE ART OF LIVING
          </span>

          <h2>
            Curated Artworks
            <br />
            for Inspired Spaces
          </h2>

          <p>
            From timeless classics to modern expressions,
            our paintings add depth, emotion and individuality
            to your interiors.
          </p>

          <button
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to discover your paintings and artwork collection."
              )
            }
          >
            Discover the Artworks <FiArrowRight />
          </button>
        </div>
      </section>

      {/* GALLERY */}
      <section className="paintings-gallery">
        <div className="paintings-gallery-title">
          <span />
          <h2>Paintings in Beautiful Homes</h2>
          <span />
        </div>

        <div className="paintings-gallery-grid">
          {galleryImages.map((image, index) => (
            <div className="paintings-gallery-item" key={image}>
              <img
                src={image}
                alt={`Paintings interior inspiration ${index + 1}`}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CONSULTATION */}
      <section className="paintings-help">
        <div className="paintings-help-copy">
          <h2>Need Help Choosing a Painting?</h2>
          <p>
            Our art experts can help you find the perfect painting
            for your space, style and décor theme.
          </p>
        </div>

        <div className="paintings-help-actions">
          <button
            className="paintings-expert-button"
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to talk to an expert about choosing a painting."
              )
            }
          >
            <FiPhone /> Talk to an Expert
          </button>

          <button
            className="paintings-callback-button"
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to request a call back about paintings."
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

export default Paintings;
