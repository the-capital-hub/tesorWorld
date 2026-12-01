
import { useMemo, useState } from "react";
import {
  FiHeart,
  FiChevronDown,
  FiArrowRight,
  FiPhone,
  FiCalendar,
} from "react-icons/fi";
import "./Sofa.css";

const products = [
  {
    id: 101,
    name: "Modern Fabric Sofa",
    category: "Sofa Sets",
    upholstery: "Fabric",
    style: "Modern",
    color: "Beige",
    image: "/images/sofa/products/modern-fabric-sofa.webp",
  },
  {
    id: 102,
    name: "L-Shaped Sectional Sofa",
    category: "L-Shaped Sofas",
    upholstery: "Linen Blend",
    style: "Contemporary",
    color: "Olive",
    image: "/images/sofa/products/l-shaped-sofa.webp",
  },
  {
    id: 103,
    name: "Velvet 3 Seater Sofa",
    category: "3 Seater Sofas",
    upholstery: "Velvet",
    style: "Luxury",
    color: "Blue",
    image: "/images/sofa/products/velvet-sofa.webp",
  },
  {
    id: 104,
    name: "Leather Sofa Set",
    category: "Sofa Sets",
    upholstery: "Leather",
    style: "Classic",
    color: "Brown",
    image: "/images/sofa/products/leather-sofa.webp",
  },
  {
    id: 105,
    name: "Contemporary Sofa",
    category: "2 Seater Sofas",
    upholstery: "Fabric",
    style: "Contemporary",
    color: "Beige",
    image: "/images/sofa/products/contemporary-sofa.webp",
  },
  {
    id: 106,
    name: "Classic Chesterfield Sofa",
    category: "Sofa Sets",
    upholstery: "Leather",
    style: "Classic",
    color: "Brown",
    image: "/images/sofa/products/chesterfield-sofa.webp",
  },
  {
    id: 107,
    name: "Minimal 2 Seater Sofa",
    category: "2 Seater Sofas",
    upholstery: "Linen Blend",
    style: "Minimal",
    color: "Beige",
    image: "/images/sofa/products/minimal-sofa.webp",
  },
  {
    id: 108,
    name: "Luxury Sectional Sofa",
    category: "Sectional Sofas",
    upholstery: "Velvet",
    style: "Luxury",
    color: "Beige",
    image: "/images/sofa/products/luxury-sectional-sofa.webp",
  },
];

const galleryImages = [
  "/images/sofa/gallery/sofa-home-1.webp",
  "/images/sofa/gallery/sofa-home-2.webp",
  "/images/sofa/gallery/sofa-home-3.webp",
  "/images/sofa/gallery/sofa-home-4.webp",
];

const filterGroups = [
  {
    title: "Category",
    key: "category",
    options: [
      "Sofa Sets",
      "Sectional Sofas",
      "L-Shaped Sofas",
      "2 Seater Sofas",
      "3 Seater Sofas",
    ],
  },
  {
    title: "Upholstery",
    key: "upholstery",
    options: ["Fabric", "Leather", "Velvet", "Bouclé", "Linen Blend"],
  },
  {
    title: "Style",
    key: "style",
    options: ["Modern", "Contemporary", "Classic", "Minimal", "Luxury"],
  },
];

const colorOptions = [
  { name: "Ivory", value: "Ivory", color: "#fff8ec" },
  { name: "Beige", value: "Beige", color: "#e7c8a5" },
  { name: "Grey", value: "Grey", color: "#aaa39a" },
  { name: "Olive", value: "Olive", color: "#4e5834" },
  { name: "Blue", value: "Blue", color: "#263c50" },
  { name: "Brown", value: "Brown", color: "#805020" },
];

const WHATSAPP_NUMBER = ""; // Add verified business WhatsApp number

function Sofa() {
  const [filters, setFilters] = useState({
    category: [],
    upholstery: [],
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
    <main className="sofa-page">

      {/* HERO */}
      <section className="sofa-hero">
        <div className="sofa-hero-content">
          <span className="sofa-kicker">SOFA COLLECTION</span>

          <h1>
            Comfort, Style
            <br />
            and Sophistication
          </h1>

          <p>
            Premium sofas that bring exceptional comfort,
            timeless style and a touch of luxury to your
            living space.
          </p>

          <a href="#sofa-products" className="sofa-hero-button">
            Explore Collection <FiArrowRight />
          </a>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="sofa-trust">
        <div className="sofa-trust-item">
          <span className="sofa-trust-icon">▱</span>
          <div>
            <h3>Premium Quality</h3>
            <p>Built for lasting comfort</p>
          </div>
        </div>

        <div className="sofa-trust-item">
          <span className="sofa-trust-icon">▤</span>
          <div>
            <h3>Superior Upholstery</h3>
            <p>Luxurious fabrics and finishes</p>
          </div>
        </div>

        <div className="sofa-trust-item">
          <span className="sofa-trust-icon">♧</span>
          <div>
            <h3>Ergonomic Comfort</h3>
            <p>Designed for everyday living</p>
          </div>
        </div>

        <div className="sofa-trust-item">
          <span className="sofa-trust-icon">⌂</span>
          <div>
            <h3>Fits Every Home</h3>
            <p>Multiple styles, sizes and layouts</p>
          </div>
        </div>
      </section>

      {/* PRODUCT SECTION */}
      <section className="sofa-products" id="sofa-products">
        <aside className="sofa-filter-sidebar">
          <h2>Filter Products</h2>

          {filterGroups.map((group) => (
            <div className="sofa-filter-group" key={group.key}>
              <h3>{group.title}</h3>
              <FiChevronDown className="sofa-filter-chevron" />

              {group.options.map((option) => (
                <label className="sofa-filter-option" key={option}>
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

          <div className="sofa-filter-group sofa-color-group">
            <h3>Color</h3>
            <FiChevronDown className="sofa-filter-chevron" />

            <div className="sofa-color-options">
              {colorOptions.map((item) => (
                <button
                  key={item.value}
                  title={item.name}
                  aria-label={`Filter by ${item.name}`}
                  className={`sofa-color-swatch ${
                    filters.color.includes(item.value) ? "selected" : ""
                  }`}
                  style={{ background: item.color }}
                  onClick={() => toggleFilter("color", item.value)}
                />
              ))}
              <button
                className="sofa-color-clear"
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
            className="sofa-clear-filter"
            onClick={() =>
              setFilters({
                category: [],
                upholstery: [],
                style: [],
                color: [],
              })
            }
          >
            Clear all filters
          </button>
        </aside>

        <div className="sofa-product-content">
          <div className="sofa-product-heading">
            <h2>Sofa Collection</h2>

            <label className="sofa-sort">
              <span>Sort by</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="featured">Featured</option>
                <option value="az">Name: A to Z</option>
                <option value="za">Name: Z to A</option>
              </select>
            </label>
          </div>

          <div className="sofa-product-grid">
            {filteredProducts.map((product) => (
              <article className="sofa-product-card" key={product.id}>
                <div className="sofa-product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />

                  <button
                    className={`sofa-heart ${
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
            <p className="sofa-no-products">
              No sofas match your selected filters.
            </p>
          )}
        </div>
      </section>

      {/* UPHOLSTERY BANNER */}
      <section className="sofa-upholstery-banner">
        <div className="sofa-upholstery-image" />

        <div className="sofa-upholstery-content">
          <span className="sofa-kicker">CRAFTED FOR COMFORT</span>

          <h2>
            Premium Upholstery
            <br />
            Unmatched Comfort
          </h2>

          <p>
            A curated range of luxurious fabrics, rich textures
            and plush comfort for a truly relaxing experience.
          </p>

          <button
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to discover upholstery options for your sofa collection."
              )
            }
          >
            Discover Upholstery Options <FiArrowRight />
          </button>
        </div>
      </section>

      {/* GALLERY */}
      <section className="sofa-gallery">
        <div className="sofa-gallery-title">
          <span />
          <h2>Sofas in Beautiful Homes</h2>
          <span />
        </div>

        <div className="sofa-gallery-grid">
          {galleryImages.map((image, index) => (
            <div className="sofa-gallery-item" key={image}>
              <img
                src={image}
                alt={`Sofa interior inspiration ${index + 1}`}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CONSULTATION */}
      <section className="sofa-help">
        <div className="sofa-help-copy">
          <h2>Need Help Choosing a Sofa?</h2>
          <p>
            Our experts are here to help you find the right size,
            style, upholstery and configuration for your home.
          </p>
        </div>

        <div className="sofa-help-actions">
          <button
            className="sofa-expert-button"
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to talk to an expert about choosing a sofa."
              )
            }
          >
            <FiPhone /> Talk to an Expert
          </button>

          <button
            className="sofa-callback-button"
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to request a call back about your sofa collection."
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

export default Sofa;
