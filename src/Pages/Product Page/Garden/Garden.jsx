
import { useMemo, useState } from "react";
import {
  FiHeart,
  FiChevronDown,
  FiArrowRight,
  FiPhone,
  FiCalendar,
} from "react-icons/fi";
import "./Garden.css";

const products = [
  {
    id: 201,
    name: "Designer Planter Set",
    category: "Planters & Pots",
    material: "Ceramic",
    style: "Modern",
    size: "Medium",
    image: "/images/garden/products/designer-planter.webp",
  },
  {
    id: 202,
    name: "Garden Buddha Décor",
    category: "Garden Décor",
    material: "Stone",
    style: "Traditional",
    size: "Large",
    image: "/images/garden/products/garden-buddha.webp",
  },
  {
    id: 203,
    name: "Outdoor Water Fountain",
    category: "Fountains & Water Features",
    material: "Stone",
    style: "Contemporary",
    size: "Large",
    image: "/images/garden/products/water-fountain.webp",
  },
  {
    id: 204,
    name: "Outdoor Lounge Chair",
    category: "Outdoor Furniture",
    material: "Metal",
    style: "Modern",
    size: "Medium",
    image: "/images/garden/products/lounge-chair.webp",
  },
  {
    id: 205,
    name: "Garden Lantern",
    category: "Lighting & Accessories",
    material: "Metal",
    style: "Traditional",
    size: "Small",
    image: "/images/garden/products/garden-lantern.webp",
  },
  {
    id: 206,
    name: "Bird Bath Stand",
    category: "Garden Décor",
    material: "Stone",
    style: "Rustic",
    size: "Large",
    image: "/images/garden/products/bird-bath.webp",
  },
  {
    id: 207,
    name: "Garden Bench",
    category: "Outdoor Furniture",
    material: "Metal",
    style: "Contemporary",
    size: "Large",
    image: "/images/garden/products/garden-bench.webp",
  },
  {
    id: 208,
    name: "Terracotta Garden Pot",
    category: "Planters & Pots",
    material: "Terracotta",
    style: "Rustic",
    size: "Medium",
    image: "/images/garden/products/terracotta-pot.webp",
  },
];

const galleryImages = [
  "/images/garden/gallery/garden-home-1.webp",
  "/images/garden/gallery/garden-home-2.webp",
  "/images/garden/gallery/garden-home-3.webp",
  "/images/garden/gallery/garden-home-4.webp",
];

const filterGroups = [
  {
    title: "Category",
    key: "category",
    options: [
      "Planters & Pots",
      "Garden Décor",
      "Outdoor Furniture",
      "Fountains & Water Features",
      "Lighting & Accessories",
    ],
  },
  {
    title: "Material",
    key: "material",
    options: ["Stone", "Ceramic", "Metal", "Terracotta", "Fiberglass"],
  },
  {
    title: "Style",
    key: "style",
    options: ["Modern", "Traditional", "Contemporary", "Rustic", "Minimal"],
  },
  {
    title: "Size",
    key: "size",
    options: ["Small", "Medium", "Large"],
  },
];

const WHATSAPP_NUMBER = ""; // Add verified business WhatsApp number

function Garden() {
  const [filters, setFilters] = useState({
    category: [],
    material: [],
    style: [],
    size: [],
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
    <main className="garden-page">

      {/* HERO */}
      <section className="garden-hero">
        <div className="garden-hero-content">
          <span className="garden-kicker">GARDEN COLLECTION</span>

          <h1>
            Bring Nature
            <br />
            Home in Style
          </h1>

          <p>
            Elegant planters, garden décor and outdoor
            accents that create a serene, green and
            inviting space.
          </p>

          <a href="#garden-products" className="garden-hero-button">
            Explore Collection <FiArrowRight />
          </a>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="garden-trust">
        <div className="garden-trust-item">
          <span className="garden-trust-icon">♧</span>
          <div>
            <h3>Nature Inspired Designs</h3>
            <p>Blend of beauty and greenery</p>
          </div>
        </div>

        <div className="garden-trust-item">
          <span className="garden-trust-icon">▤</span>
          <div>
            <h3>Durable & Weather-Resistant</h3>
            <p>Made for outdoor living</p>
          </div>
        </div>

        <div className="garden-trust-item">
          <span className="garden-trust-icon">♧</span>
          <div>
            <h3>Premium Materials</h3>
            <p>Stone, metal, ceramic and more</p>
          </div>
        </div>

        <div className="garden-trust-item">
          <span className="garden-trust-icon">⌂</span>
          <div>
            <h3>Enhances Every Space</h3>
            <p>Gardens, patios, balconies & terraces</p>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="garden-products" id="garden-products">
        <aside className="garden-filter-sidebar">
          <h2>Filter Products</h2>

          {filterGroups.map((group) => (
            <div className="garden-filter-group" key={group.key}>
              <h3>{group.title}</h3>
              <FiChevronDown className="garden-filter-chevron" />

              {group.options.map((option) => (
                <label className="garden-filter-option" key={option}>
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
            className="garden-clear-filter"
            onClick={() =>
              setFilters({
                category: [],
                material: [],
                style: [],
                size: [],
              })
            }
          >
            Clear all filters
          </button>
        </aside>

        <div className="garden-product-content">
          <div className="garden-product-heading">
            <h2>Garden Collection</h2>

            <label className="garden-sort">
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

          <div className="garden-product-grid">
            {filteredProducts.map((product) => (
              <article className="garden-product-card" key={product.id}>
                <div className="garden-product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />

                  <button
                    className={`garden-heart ${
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
            <p className="garden-no-products">
              No products match your selected filters.
            </p>
          )}
        </div>
      </section>

      {/* OUTDOOR LIVING BANNER */}
      <section className="garden-outdoor-banner">
        <div className="garden-outdoor-image" />

        <div className="garden-outdoor-content">
          <span className="garden-kicker">OUTDOOR LIVING</span>

          <h2>
            Create Your
            <br />
            Dream Garden
          </h2>

          <p>
            Curated garden furniture and décor to transform
            your outdoor space into a peaceful retreat.
          </p>

          <button
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to explore your outdoor living and garden collection."
              )
            }
          >
            Explore Outdoor Living <FiArrowRight />
          </button>
        </div>
      </section>

      {/* GALLERY */}
      <section className="garden-gallery">
        <div className="garden-gallery-title">
          <span />
          <h2>Gardens in Beautiful Homes</h2>
          <span />
        </div>

        <div className="garden-gallery-grid">
          {galleryImages.map((image, index) => (
            <div className="garden-gallery-item" key={image}>
              <img
                src={image}
                alt={`Garden inspiration ${index + 1}`}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CONSULTATION */}
      <section className="garden-help">
        <div className="garden-help-copy">
          <h2>Need Help Designing Your Garden?</h2>
          <p>
            Our experts can help you choose the right planters,
            décor, furniture and layout for your space.
          </p>
        </div>

        <div className="garden-help-actions">
          <button
            className="garden-expert-button"
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to talk to an expert about designing my garden."
              )
            }
          >
            <FiPhone /> Talk to an Expert
          </button>

          <button
            className="garden-callback-button"
            onClick={() =>
              sendEnquiry(
                "Hello TESOR WORLD, I would like to request a call back about the garden collection."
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

export default Garden;
