
import { useMemo, useState } from "react";
import {
  FiHeart,
  FiChevronDown,
  FiArrowRight,
  FiPhone,
  FiCalendar,
} from "react-icons/fi";
import "./HomeFragrances.css";

const products = [
  {
    id: 401,
    name: "Luxury Scented Candle",
    category: "Scented Candles",
    fragrance: "Floral",
    format: "Candle",
    style: "Luxury",
    image: "/images/home-fragrances/products/luxury-candle.webp",
  },
  {
    id: 402,
    name: "Elegant Reed Diffuser",
    category: "Reed Diffusers",
    fragrance: "Woody",
    format: "Diffuser",
    style: "Modern",
    image: "/images/home-fragrances/products/reed-diffuser.webp",
  },
  {
    id: 403,
    name: "Decorative Aroma Burner",
    category: "Aroma Accessories",
    fragrance: "Fresh",
    format: "Burner",
    style: "Contemporary",
    image: "/images/home-fragrances/products/aroma-burner.webp",
  },
  {
    id: 404,
    name: "Traditional Incense Holder",
    category: "Incense & Holders",
    fragrance: "Woody",
    format: "Incense",
    style: "Traditional",
    image: "/images/home-fragrances/products/incense-holder.webp",
  },
  {
    id: 405,
    name: "Premium Fragrance Set",
    category: "Fragrance Sets",
    fragrance: "Floral",
    format: "Gift Set",
    style: "Luxury",
    image: "/images/home-fragrances/products/fragrance-set.webp",
  },
  {
    id: 406,
    name: "Minimal Ceramic Diffuser",
    category: "Reed Diffusers",
    fragrance: "Fresh",
    format: "Diffuser",
    style: "Minimal",
    image: "/images/home-fragrances/products/ceramic-diffuser.webp",
  },
  {
    id: 407,
    name: "Decorative Candle Stand",
    category: "Aroma Accessories",
    fragrance: "Citrus",
    format: "Accessory",
    style: "Contemporary",
    image: "/images/home-fragrances/products/candle-stand.webp",
  },
  {
    id: 408,
    name: "Artisan Incense Collection",
    category: "Incense & Holders",
    fragrance: "Floral",
    format: "Incense",
    style: "Traditional",
    image: "/images/home-fragrances/products/incense-collection.webp",
  },
];

const filterGroups = [
  {
    title: "Category",
    key: "category",
    options: [
      "Scented Candles",
      "Reed Diffusers",
      "Incense & Holders",
      "Aroma Accessories",
      "Fragrance Sets",
    ],
  },
  {
    title: "Fragrance Type",
    key: "fragrance",
    options: ["Floral", "Woody", "Fresh", "Citrus"],
  },
  {
    title: "Format",
    key: "format",
    options: ["Candle", "Diffuser", "Incense", "Burner", "Gift Set", "Accessory"],
  },
  {
    title: "Style",
    key: "style",
    options: ["Modern", "Traditional", "Contemporary", "Minimal", "Luxury"],
  },
];

const galleryImages = [
  "/images/home-fragrances/gallery/fragrance-home-1.webp",
  "/images/home-fragrances/gallery/fragrance-home-2.webp",
  "/images/home-fragrances/gallery/fragrance-home-3.webp",
  "/images/home-fragrances/gallery/fragrance-home-4.webp",
];

const WHATSAPP_NUMBER = ""; // Add verified business WhatsApp number

function HomeFragrances() {
  const [filters, setFilters] = useState({
    category: [],
    fragrance: [],
    format: [],
    style: [],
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
    <main className="fragrance-page">

      {/* HERO */}
      <section className="fragrance-hero">
        <div className="fragrance-hero-content">
          <span className="fragrance-kicker">
            HOME FRAGRANCES COLLECTION
          </span>

          <h1>
            Scent Your Home
            <br />
            with Elegance
          </h1>

          <p>
            Discover beautiful home fragrances, elegant
            diffusers and scented accents that make every
            corner feel welcoming.
          </p>

          <a href="#fragrance-products" className="fragrance-hero-button">
            Explore Collection <FiArrowRight />
          </a>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="fragrance-trust">
        <div className="fragrance-trust-item">
          <span className="fragrance-trust-icon">✧</span>
          <div>
            <h3>Beautiful Fragrances</h3>
            <p>Thoughtfully selected scents</p>
          </div>
        </div>

        <div className="fragrance-trust-item">
          <span className="fragrance-trust-icon">◇</span>
          <div>
            <h3>Elegant Designs</h3>
            <p>Beautiful home accents</p>
          </div>
        </div>

        <div className="fragrance-trust-item">
          <span className="fragrance-trust-icon">♧</span>
          <div>
            <h3>For Every Mood</h3>
            <p>Explore different scent profiles</p>
          </div>
        </div>

        <div className="fragrance-trust-item">
          <span className="fragrance-trust-icon">⌂</span>
          <div>
            <h3>Everyday Ambience</h3>
            <p>Thoughtful finishing touches</p>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section
        className="fragrance-products"
        id="fragrance-products"
      >
        <aside className="fragrance-filter-sidebar">
          <h2>Filter Products</h2>

          {filterGroups.map((group) => (
            <div className="fragrance-filter-group" key={group.key}>
              <h3>{group.title}</h3>
              <FiChevronDown className="fragrance-filter-chevron" />

              {group.options.map((option) => (
                <label className="fragrance-filter-option" key={option}>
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

          <button
            className="fragrance-clear-filter"
            onClick={() =>
              setFilters({
                category: [],
                fragrance: [],
                format: [],
                style: [],
              })
            }
          >
            Clear all filters
          </button>
        </aside>

        <div className="fragrance-product-content">
          <div className="fragrance-product-heading">
            <h2>Home Fragrances</h2>

            <label className="fragrance-sort">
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

          <div className="fragrance-product-grid">
            {filteredProducts.map((product) => (
              <article className="fragrance-product-card" key={product.id}>
                <div className="fragrance-product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />

                  <button
                    className={`fragrance-heart ${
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
            <p className="fragrance-no-products">
              No products match your selected filters.
            </p>
          )}
        </div>
      </section>

      {/* SIGNATURE SCENTS BANNER */}
      <section className="fragrance-signature-banner">
        <div className="fragrance-signature-image" />

        <div className="fragrance-signature-content">
          <span className="fragrance-kicker">
            THE ART OF HOME FRAGRANCE
          </span>

          <h2>
            Create Your
            <br />
            Signature Ambience
          </h2>

          <p>
            Discover fragrances and decorative accents
            that bring warmth, character and a welcoming
            atmosphere to your home.
          </p>

          <button
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to explore your home fragrance collection."
              )
            }
          >
            Discover Fragrances <FiArrowRight />
          </button>
        </div>
      </section>

      {/* GALLERY */}
      <section className="fragrance-gallery">
        <div className="fragrance-gallery-title">
          <span />
          <h2>Fragrance in Beautiful Homes</h2>
          <span />
        </div>

        <div className="fragrance-gallery-grid">
          {galleryImages.map((image, index) => (
            <div className="fragrance-gallery-item" key={image}>
              <img
                src={image}
                alt={`Home fragrance inspiration ${index + 1}`}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CONSULTATION */}
      <section className="fragrance-help">
        <div className="fragrance-help-copy">
          <h2>Need Help Choosing a Fragrance?</h2>
          <p>
            Our team can help you explore home fragrance
            options and decorative accents for your space.
          </p>
        </div>

        <div className="fragrance-help-actions">
          <button
            className="fragrance-expert-button"
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to talk to an expert about your home fragrances."
              )
            }
          >
            <FiPhone /> Talk to an Expert
          </button>

          <button
            className="fragrance-callback-button"
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to request a call back about the home fragrance collection."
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

export default HomeFragrances;
