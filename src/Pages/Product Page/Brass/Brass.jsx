
import { useMemo, useState } from "react";
import {
  FiHeart,
  FiChevronDown,
  FiArrowRight,
  FiPhone,
  FiCalendar,
} from "react-icons/fi";
import "./Brass.css";

const products = [
  {
    id: 1,
    name: "Brass Ganesha Idol",
    category: "Idols & Statues",
    size: "Medium",
    style: "Traditional",
    image: "/images/brass/products/brass-ganesha.webp",
  },
  {
    id: 2,
    name: "Traditional Brass Diya",
    category: "Lamps & Diyas",
    size: "Large",
    style: "Traditional",
    image: "/images/brass/products/brass-diya.webp",
  },
  {
    id: 3,
    name: "Brass Urli Bowl",
    category: "Urli & Bowls",
    size: "Medium",
    style: "Decorative",
    image: "/images/brass/products/brass-urli.webp",
  },
  {
    id: 4,
    name: "Brass Elephant Décor",
    category: "Decor Accents",
    size: "Small",
    style: "Antique",
    image: "/images/brass/products/brass-elephant.webp",
  },
  {
    id: 5,
    name: "Brass Flower Vase",
    category: "Vases & Planters",
    size: "Large",
    style: "Decorative",
    image: "/images/brass/products/brass-vase.webp",
  },
  {
    id: 6,
    name: "Brass Peacock Décor",
    category: "Decor Accents",
    size: "Medium",
    style: "Traditional",
    image: "/images/brass/products/brass-peacock.webp",
  },
  {
    id: 7,
    name: "Brass Temple Bell",
    category: "Decor Accents",
    size: "Small",
    style: "Temple",
    image: "/images/brass/products/brass-bell.webp",
  },
  {
    id: 8,
    name: "Brass Puja Thali Set",
    category: "Lamps & Diyas",
    size: "Medium",
    style: "Traditional",
    image: "/images/brass/products/brass-puja-thali.webp",
  },
];

const galleryImages = [
  "/images/brass/gallery/brass-home-1.webp",
  "/images/brass/gallery/brass-home-2.webp",
  "/images/brass/gallery/brass-home-3.webp",
  "/images/brass/gallery/brass-home-4.webp",
];

const filterGroups = [
  {
    title: "Category",
    key: "category",
    options: [
      "Idols & Statues",
      "Lamps & Diyas",
      "Urli & Bowls",
      "Vases & Planters",
      "Decor Accents",
    ],
  },
  {
    title: "Size",
    key: "size",
    options: ["Small", "Medium", "Large"],
  },
  {
    title: "Style",
    key: "style",
    options: [
      "Traditional",
      "Antique",
      "Contemporary",
      "Temple",
      "Decorative",
    ],
  },
];

const WHATSAPP_NUMBER = ""; // Add verified business WhatsApp number

function Brass() {
  const [filters, setFilters] = useState({
    category: [],
    size: [],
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
    <main className="brass-page">

      {/* HERO */}
      <section className="brass-hero">
        <div className="brass-hero-content">
          <span className="brass-kicker">BRASS COLLECTION</span>

          <h1>
            Timeless Brass
            <br />
            for Elegant Homes
          </h1>

          <p>
            Exquisite brass decor, idols, lamps and accents
            that bring tradition, positivity and lasting
            beauty to your space.
          </p>

          <a href="#brass-products" className="brass-hero-button">
            Explore Collection <FiArrowRight />
          </a>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="brass-trust">
        <div className="brass-trust-item">
          <span className="brass-trust-icon">♧</span>
          <div>
            <h3>Traditional Artistry</h3>
            <p>Inspired by Indian heritage</p>
          </div>
        </div>

        <div className="brass-trust-item">
          <span className="brass-trust-icon">◇</span>
          <div>
            <h3>Pure & Premium Brass</h3>
            <p>Superior quality and finish</p>
          </div>
        </div>

        <div className="brass-trust-item">
          <span className="brass-trust-icon">♧</span>
          <div>
            <h3>Long Lasting Beauty</h3>
            <p>Durable and low maintenance</p>
          </div>
        </div>

        <div className="brass-trust-item">
          <span className="brass-trust-icon">⌂</span>
          <div>
            <h3>Versatile for Every Space</h3>
            <p>Home, office and gifting</p>
          </div>
        </div>
      </section>

      {/* PRODUCT SECTION */}
      <section className="brass-products" id="brass-products">
        <aside className="brass-filter-sidebar">
          <h2>Filter Products</h2>

          {filterGroups.map((group) => (
            <div className="brass-filter-group" key={group.key}>
              <h3>{group.title}</h3>
              <FiChevronDown className="brass-filter-chevron" />

              {group.options.map((option) => (
                <label className="brass-filter-option" key={option}>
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
            className="brass-clear-filter"
            onClick={() =>
              setFilters({ category: [], size: [], style: [] })
            }
          >
            Clear all filters
          </button>
        </aside>

        <div className="brass-product-content">
          <div className="brass-product-heading">
            <h2>Brass Collection</h2>

            <label className="brass-sort">
              <span>Sort by</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="featured">Featured</option>
                <option value="az">Name: A to Z</option>
                <option value="za">Name: Z to A</option>
              </select>
            </label>
          </div>

          <div className="brass-product-grid">
            {filteredProducts.map((product) => (
              <article className="brass-product-card" key={product.id}>
                <div className="brass-product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />

                  <button
                    className={`brass-heart ${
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
            <p className="brass-no-products">
              No products match your selected filters.
            </p>
          )}
        </div>
      </section>

      {/* CRAFTSMANSHIP BANNER */}
      <section className="brass-craft-banner">
        <div className="brass-craft-image" />

        <div className="brass-craft-content">
          <span className="brass-kicker">THE ART OF BRASS</span>

          <h2>
            Handcrafted in
            <br />
            Timeless Tradition
          </h2>

          <p>
            Intricately designed brass pieces that celebrate
            India's rich metal craftsmanship.
          </p>

          <button
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to know more about your brass collection and craftsmanship."
              )
            }
          >
            Discover Our Craftsmanship <FiArrowRight />
          </button>
        </div>
      </section>

      {/* GALLERY */}
      <section className="brass-gallery">
        <div className="brass-gallery-title">
          <span />
          <h2>Brass in Beautiful Homes</h2>
          <span />
        </div>

        <div className="brass-gallery-grid">
          {galleryImages.map((image, index) => (
            <div className="brass-gallery-item" key={image}>
              <img
                src={image}
                alt={`Brass home inspiration ${index + 1}`}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CONSULTATION STRIP */}
      <section className="brass-help">
        <div className="brass-help-copy">
          <h2>Need Help Choosing Brass Décor?</h2>
          <p>
            Our experts can help you find the perfect pieces
            for your home or a special gift.
          </p>
        </div>

        <div className="brass-help-actions">
          <button
            className="brass-expert-button"
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to talk to an expert about your brass collection."
              )
            }
          >
            <FiPhone /> Talk to an Expert
          </button>

          <button
            className="brass-callback-button"
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to request a call back about your brass collection."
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

export default Brass;
