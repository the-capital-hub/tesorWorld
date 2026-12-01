
import { useMemo, useState } from "react";
import {
  FiHeart,
  FiChevronDown,
  FiArrowRight,
  FiPhone,
  FiCalendar,
} from "react-icons/fi";
import "./CurtainsBlinds.css";

const products = [
  {
    id: 501,
    name: "Textured Linen Curtain",
    category: "Curtains",
    fabric: "Linen",
    style: "Modern",
    colour: "Beige",
    image: "/images/curtains-blinds/products/linen-curtain.webp",
  },
  {
    id: 502,
    name: "Velvet Elegance Curtain",
    category: "Curtains",
    fabric: "Velvet",
    style: "Luxury",
    colour: "Green",
    image: "/images/curtains-blinds/products/velvet-curtain.webp",
  },
  {
    id: 503,
    name: "Sheer White Curtain",
    category: "Sheer Curtains",
    fabric: "Polyester",
    style: "Minimal",
    colour: "White",
    image: "/images/curtains-blinds/products/sheer-curtain.webp",
  },
  {
    id: 504,
    name: "Blackout Curtain",
    category: "Blackout Curtains",
    fabric: "Polyester",
    style: "Modern",
    colour: "Brown",
    image: "/images/curtains-blinds/products/blackout-curtain.webp",
  },
  {
    id: 505,
    name: "Patterned Designer Curtain",
    category: "Curtains",
    fabric: "Cotton",
    style: "Traditional",
    colour: "Beige",
    image: "/images/curtains-blinds/products/patterned-curtain.webp",
  },
  {
    id: 506,
    name: "Dual Layer Curtain Set",
    category: "Layered Sets",
    fabric: "Linen",
    style: "Contemporary",
    colour: "Beige",
    image: "/images/curtains-blinds/products/dual-layer-curtain.webp",
  },
  {
    id: 507,
    name: "Roman Blind",
    category: "Blinds",
    fabric: "Cotton",
    style: "Minimal",
    colour: "Beige",
    image: "/images/curtains-blinds/products/roman-blind.webp",
  },
  {
    id: 508,
    name: "Roller Blind",
    category: "Blinds",
    fabric: "Polyester",
    style: "Modern",
    colour: "Brown",
    image: "/images/curtains-blinds/products/roller-blind.webp",
  },
];

const filterGroups = [
  {
    title: "Category",
    key: "category",
    options: [
      "Curtains",
      "Blinds",
      "Sheer Curtains",
      "Blackout Curtains",
      "Layered Sets",
    ],
  },
  {
    title: "Fabric",
    key: "fabric",
    options: ["Cotton", "Linen", "Velvet", "Polyester", "Silk Blend"],
  },
  {
    title: "Style",
    key: "style",
    options: ["Modern", "Contemporary", "Traditional", "Minimal", "Luxury"],
  },
];

const colourOptions = [
  { name: "White", value: "White", color: "#fffaf0" },
  { name: "Beige", value: "Beige", color: "#e8c9a2" },
  { name: "Brown", value: "Brown", color: "#9b7655" },
  { name: "Green", value: "Green", color: "#52623a" },
  { name: "Blue", value: "Blue", color: "#173a55" },
  { name: "Red", value: "Red", color: "#762d27" },
];

const galleryImages = [
  "/images/curtains-blinds/gallery/curtain-home-1.webp",
  "/images/curtains-blinds/gallery/curtain-home-2.webp",
  "/images/curtains-blinds/gallery/curtain-home-3.webp",
  "/images/curtains-blinds/gallery/curtain-home-4.webp",
];

const WHATSAPP_NUMBER = ""; // Add verified business WhatsApp number

function CurtainsBlinds() {
  const [filters, setFilters] = useState({
    category: [],
    fabric: [],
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
    <main className="curtains-page">

      {/* HERO */}
      <section className="curtains-hero">
        <div className="curtains-hero-content">
          <span className="curtains-kicker">
            CURTAINS & BLINDS COLLECTION
          </span>

          <h1>
            Dress Your
            <br />
            Windows with
            <br />
            Elegance
          </h1>

          <p>
            A refined collection of curtains and blinds
            that elevate your interiors with style,
            comfort and the perfect light.
          </p>

          <a href="#curtains-products" className="curtains-hero-button">
            Explore Collection <FiArrowRight />
          </a>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="curtains-trust">
        <div className="curtains-trust-item">
          <span className="curtains-trust-icon">▱</span>
          <div>
            <h3>Premium Fabrics</h3>
            <p>Rich, durable and elegant</p>
          </div>
        </div>

        <div className="curtains-trust-item">
          <span className="curtains-trust-icon">◇</span>
          <div>
            <h3>Elegant Finishes</h3>
            <p>Detailed and refined styling</p>
          </div>
        </div>

        <div className="curtains-trust-item">
          <span className="curtains-trust-icon">☷</span>
          <div>
            <h3>Customisation Options</h3>
            <p>Tailored to your space and size</p>
          </div>
        </div>

        <div className="curtains-trust-item">
          <span className="curtains-trust-icon">⌂</span>
          <div>
            <h3>Enhances Every Room</h3>
            <p>Living rooms, bedrooms, offices and more</p>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section
        className="curtains-products"
        id="curtains-products"
      >
        <aside className="curtains-filter-sidebar">
          <h2>Filter Products</h2>

          {filterGroups.map((group) => (
            <div className="curtains-filter-group" key={group.key}>
              <h3>{group.title}</h3>
              <FiChevronDown className="curtains-filter-chevron" />

              {group.options.map((option) => (
                <label className="curtains-filter-option" key={option}>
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

          <div className="curtains-filter-group curtains-colour-group">
            <h3>Colour</h3>
            <FiChevronDown className="curtains-filter-chevron" />

            <div className="curtains-colour-options">
              {colourOptions.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  title={item.name}
                  aria-label={`Filter by ${item.name}`}
                  className={`curtains-colour-swatch ${
                    filters.colour.includes(item.value) ? "selected" : ""
                  }`}
                  style={{ background: item.color }}
                  onClick={() => toggleFilter("colour", item.value)}
                />
              ))}

              <button
                type="button"
                className="curtains-colour-clear"
                title="Clear colour filters"
                onClick={() =>
                  setFilters((current) => ({ ...current, colour: [] }))
                }
              >
                +
              </button>
            </div>
          </div>

          <button
            className="curtains-clear-filter"
            onClick={() =>
              setFilters({
                category: [],
                fabric: [],
                style: [],
                colour: [],
              })
            }
          >
            Clear all filters
          </button>
        </aside>

        <div className="curtains-product-content">
          <div className="curtains-product-heading">
            <h2>Curtains & Blinds Collection</h2>

            <label className="curtains-sort">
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

          <div className="curtains-product-grid">
            {filteredProducts.map((product) => (
              <article className="curtains-product-card" key={product.id}>
                <div className="curtains-product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />

                  <button
                    className={`curtains-heart ${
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
            <p className="curtains-no-products">
              No products match your selected filters.
            </p>
          )}
        </div>
      </section>

      {/* WINDOW STYLING BANNER */}
      <section className="curtains-styling-banner">
        <div className="curtains-styling-image" />

        <div className="curtains-styling-content">
          <span className="curtains-kicker">
            LUXURY WINDOW STYLING
          </span>

          <h2>
            Transform Your
            <br />
            Spaces with
            <br />
            Bespoke Window Solutions
          </h2>

          <p>
            From flowing curtains to sleek blinds,
            discover styles that bring beauty, privacy
            and comfort to your home.
          </p>

          <button
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to explore your window styling and curtains collection."
              )
            }
          >
            Explore Window Styling <FiArrowRight />
          </button>
        </div>
      </section>

      {/* GALLERY */}
      <section className="curtains-gallery">
        <div className="curtains-gallery-title">
          <span />
          <h2>Curtains & Blinds in Beautiful Homes</h2>
          <span />
        </div>

        <div className="curtains-gallery-grid">
          {galleryImages.map((image, index) => (
            <div className="curtains-gallery-item" key={image}>
              <img
                src={image}
                alt={`Curtains and blinds interior inspiration ${index + 1}`}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CONSULTATION */}
      <section className="curtains-help">
        <div className="curtains-help-copy">
          <h2>Need Help Choosing Curtains & Blinds?</h2>
          <p>
            Our experts can help you select the right fabric,
            style and window solution for your space.
          </p>
        </div>

        <div className="curtains-help-actions">
          <button
            className="curtains-expert-button"
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to talk to an expert about choosing curtains and blinds."
              )
            }
          >
            <FiPhone /> Talk to an Expert
          </button>

          <button
            className="curtains-callback-button"
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to request a call back about curtains and blinds."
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

export default CurtainsBlinds;
