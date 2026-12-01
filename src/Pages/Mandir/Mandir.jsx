
import { useMemo, useState } from "react";
import {
  FiChevronDown,
  FiHeart,
  FiPhone,
  FiCalendar,
  FiArrowRight,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import productData from "../ProductDetails/productData";
import "./Mandir.css";

// Products are now loaded from the central catalogue
const products = productData
  .filter((product) => product.category === "Mandir")
  .map((product) => ({
    ...product,
    image: product.images?.[0] || product.image,
    material: product.filters?.material || "Please enquire",
    size: product.filters?.size || "Please enquire",
    style: product.filters?.style || "Please enquire",
  }));

const galleryImages = [
  "/images/mandir/gallery/mandir-home-1.webp",
  "/images/mandir/gallery/mandir-home-2.webp",
  "/images/mandir/gallery/mandir-home-3.webp",
  "/images/mandir/gallery/mandir-home-4.webp",
];

const filterGroups = [
  {
    title: "Material",
    key: "material",
    options: ["Wood", "Marble", "Brass", "Engineered Wood"],
  },
  {
    title: "Size",
    key: "size",
    options: ["Compact", "Medium", "Large"],
  },
  {
    title: "Style",
    key: "style",
    options: ["Traditional", "Contemporary", "Carved", "Minimal"],
  },
];

const WHATSAPP_NUMBER = ""; // Add verified business WhatsApp number

function Mandir() {
  const [filters, setFilters] = useState({
    material: [],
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

  const visibleProducts = useMemo(() => {
    let result = products.filter((product) =>
      Object.entries(filters).every(
        ([key, values]) =>
          values.length === 0 || values.includes(product[key])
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

  return (
    <main className="mandir-page">

      {/* HERO */}
      <section className="mandir-hero">
        <div className="mandir-hero-content">
          <span className="mandir-kicker">MANDIR COLLECTION</span>

          <h1>
            Sacred Spaces
            <br />
            for a Peaceful Home
          </h1>

          <p>
            Exquisite home mandirs that blend devotion,
            craftsmanship and timeless elegance.
          </p>

          <a href="#mandir-products" className="mandir-hero-button">
            Explore Collection <FiArrowRight />
          </a>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="mandir-trust">
        <div className="mandir-trust-item">
          <span className="mandir-trust-icon">♧</span>
          <div>
            <h3>Authentic Craftsmanship</h3>
            <p>Rooted in Indian heritage</p>
          </div>
        </div>

        <div className="mandir-trust-item">
          <span className="mandir-trust-icon">◇</span>
          <div>
            <h3>Premium Materials</h3>
            <p>Wood, Brass and Marble</p>
          </div>
        </div>

        <div className="mandir-trust-item">
          <span className="mandir-trust-icon">♧</span>
          <div>
            <h3>Made to Last</h3>
            <p>Durable and timeless</p>
          </div>
        </div>

        <div className="mandir-trust-item">
          <span className="mandir-trust-icon">⌂</span>
          <div>
            <h3>Perfect for Every Home</h3>
            <p>Compact to grand designs</p>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="mandir-products" id="mandir-products">

        <aside className="mandir-filter-sidebar">
          <h2>Filter Products</h2>

          {filterGroups.map((group) => (
            <div className="mandir-filter-group" key={group.key}>
              <h3>{group.title}</h3>
              <FiChevronDown className="mandir-filter-chevron" />

              {group.options.map((option) => (
                <label
                  key={option}
                  className="mandir-filter-option"
                >
                  <input
                    type="checkbox"
                    checked={filters[group.key].includes(option)}
                    onChange={() =>
                      toggleFilter(group.key, option)
                    }
                  />

                  <span>{option}</span>
                </label>
              ))}
            </div>
          ))}

          <button
            className="mandir-clear-filter"
            onClick={() =>
              setFilters({
                material: [],
                size: [],
                style: [],
              })
            }
            type="button"
          >
            Clear all filters
          </button>
        </aside>

        <div className="mandir-product-content">

          <div className="mandir-product-heading">
            <h2>Mandir Collection</h2>

            <label className="mandir-sort">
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

          <div className="mandir-product-grid">
            {visibleProducts.map((product) => (
              <article
                className="mandir-product-card"
                key={product.id}
              >
                <div className="mandir-product-image">

                  <Link
                    to={`/product/${product.slug}`}
                    aria-label={`View ${product.name} details`}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />
                  </Link>

                  <button
                    className={`mandir-heart ${
                      wishlist.includes(product.id) ? "active" : ""
                    }`}
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={`Add ${product.name} to wishlist`}
                    type="button"
                  >
                    <FiHeart />
                  </button>
                </div>

                <h3>{product.name}</h3>

                <Link
                  to={`/product/${product.slug}`}
                  className="mandir-view-details"
                >
                  View Details <FiArrowRight />
                </Link>
              </article>
            ))}
          </div>

          {visibleProducts.length === 0 && (
            <p className="mandir-no-products">
              No products match your selected filters.
            </p>
          )}
        </div>
      </section>

      {/* CUSTOM MANDIR BANNER */}
      <section className="mandir-custom-banner">
        <div className="mandir-custom-image" />

        <div className="mandir-custom-copy">
          <span className="mandir-kicker">
            CUSTOM MANDIR DESIGN
          </span>

          <h2>
            A Mandir Crafted
            <br />
            Especially for You
          </h2>

          <p>
            Create a sacred space that fits your home,
            your style and your spiritual needs.
          </p>

          <button
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to request a custom mandir design."
              )
            }
            type="button"
          >
            Request Custom Design <FiArrowRight />
          </button>
        </div>
      </section>

      {/* GALLERY */}
      <section className="mandir-gallery">
        <div className="mandir-gallery-title">
          <span />
          <h2>Mandir in Beautiful Homes</h2>
          <span />
        </div>

        <div className="mandir-gallery-grid">
          {galleryImages.map((image, index) => (
            <div className="mandir-gallery-item" key={image}>
              <img
                src={image}
                alt={`Mandir interior inspiration ${index + 1}`}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>

      {/* BOTTOM CONSULTATION STRIP */}
      <section className="mandir-help">
        <div className="mandir-help-copy">
          <h2>Need Help Choosing a Mandir?</h2>

          <p>
            Our experts are here to guide you with the right size,
            material and design for your home.
          </p>
        </div>

        <div className="mandir-help-actions">

          <button
            className="mandir-expert-button"
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to talk to an expert about choosing a mandir."
              )
            }
            type="button"
          >
            <FiPhone /> Talk to an Expert
          </button>

          <button
            className="mandir-callback-button"
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to request a call back regarding the mandir collection."
              )
            }
            type="button"
          >
            <FiCalendar /> Get a Call Back
          </button>

        </div>
      </section>

    </main>
  );
}

export default Mandir;
