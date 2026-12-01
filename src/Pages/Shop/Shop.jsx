
import React, { useMemo, useState } from "react";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiSearch,
  FiHeart,
  FiChevronDown,
  FiSliders,
  FiTruck,
  FiShield,
  FiCreditCard,
  FiHeadphones,
  FiX,
} from "react-icons/fi";
import "./Shop.css";

const categories = [
  ["Mandir", "mandir"],
  ["Brass", "brass"],
  ["Sofa", "sofa"],
  ["Garden", "garden"],
  ["Wall Décor", "wall-decor"],
  ["Home Fragrances", "fragrance"],
  ["Curtains & Blinds", "curtains"],
  ["Furniture", "furniture"],
  ["Tableware", "tableware"],
  ["Wallpaper", "wallpaper"],
  ["Paintings", "paintings"],
  ["Wooden Flooring", "flooring"],
  ["Mattress", "mattress"],
].map(([name, file]) => ({
  name,
  image: `/images/shop/categories/${file}.webp`,
}));

const collections = [
  {
    title: "Home Décor",
    category: "Brass",
    image: "/images/shop/collections/home-decor.webp",
  },
  {
    title: "Furniture",
    category: "Furniture",
    image: "/images/shop/collections/furniture.webp",
  },
  {
    title: "Furnishings",
    category: "Curtains & Blinds",
    image: "/images/shop/collections/furnishings.webp",
  },
  {
    title: "Lighting & Lamps",
    category: "Brass",
    image: "/images/shop/collections/lighting.webp",
  },
  {
    title: "Pooja Essentials",
    category: "Mandir",
    image: "/images/shop/collections/pooja.webp",
  },
  {
    title: "Serveware & Dining",
    category: "Tableware",
    image: "/images/shop/collections/dining.webp",
  },
];

// Visual catalogue placeholders.
// Replace these entries with verified product data before launch.
// No live price, stock, rating or SKU is fabricated here.
const products = [
  {
    id: "product-01",
    name: "Brass Decorative Collection",
    category: "Brass",
    image: "/images/shop/products/brass-decor.webp",
    description: "Explore decorative brass accents for your home.",
  },
  {
    id: "product-02",
    name: "Ceramic Vase Collection",
    category: "Home Fragrances",
    image: "/images/shop/products/ceramic-vases.webp",
    description: "Bring thoughtful details to your living spaces.",
  },
  {
    id: "product-03",
    name: "Decorative Lighting",
    category: "Brass",
    image: "/images/shop/products/table-lamp.webp",
    description: "Discover lighting pieces for warm interiors.",
  },
  {
    id: "product-04",
    name: "Embroidered Furnishings",
    category: "Curtains & Blinds",
    image: "/images/shop/products/cushion.webp",
    description: "Explore textures and patterns for your home.",
  },
  {
    id: "product-05",
    name: "Mandir & Pooja Collection",
    category: "Mandir",
    image: "/images/shop/products/mandir.webp",
    description: "Create a thoughtful space for daily rituals.",
  },
  {
    id: "product-06",
    name: "Decorative Wall Mirror",
    category: "Wall Décor",
    image: "/images/shop/products/wall-mirror.webp",
    description: "Add character to your walls and interiors.",
  },
  {
    id: "product-07",
    name: "Carved Wooden Furniture",
    category: "Furniture",
    image: "/images/shop/products/wooden-furniture.webp",
    description: "Explore furniture for distinctive spaces.",
  },
  {
    id: "product-08",
    name: "Tableware Collection",
    category: "Tableware",
    image: "/images/shop/products/tableware.webp",
    description: "Discover pieces for dining and entertaining.",
  },
];

const services = [
  {
    icon: <FiTruck />,
    title: "Pan India Delivery",
    description: "Delivery across India",
  },
  {
    icon: <FiShield />,
    title: "Quality Focused",
    description: "Thoughtfully selected products",
  },
  {
    icon: <FiCreditCard />,
    title: "Payment Assistance",
    description: "Order payment support",
  },
  {
    icon: <FiHeadphones />,
    title: "Customer Support",
    description: "Here to help you",
  },
];

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("tesorWishlist") || "[]");
    } catch {
      return [];
    }
  });

  const visibleProducts = useMemo(() => {
    let result = [...products];

    if (activeCategory !== "All") {
      result = result.filter(
        (product) => product.category === activeCategory
      );
    }

    if (searchTerm.trim()) {
      const query = searchTerm.toLowerCase();
      result = result.filter((product) =>
        `${product.name} ${product.category} ${product.description}`
          .toLowerCase()
          .includes(query)
      );
    }

    if (sortBy === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [activeCategory, searchTerm, sortBy]);

  const chooseCategory = (category) => {
    setActiveCategory(category);
    setFiltersOpen(false);
    document.getElementById("shop-products")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const toggleWishlist = (productId) => {
    const updated = wishlist.includes(productId)
      ? wishlist.filter((id) => id !== productId)
      : [...wishlist, productId];

    setWishlist(updated);

    try {
      localStorage.setItem("tesorWishlist", JSON.stringify(updated));
      window.dispatchEvent(new Event("tesorWishlistUpdated"));
    } catch (error) {
      console.error("Wishlist could not be saved", error);
    }
  };

  const resetFilters = () => {
    setActiveCategory("All");
    setSearchTerm("");
    setSortBy("featured");
  };

  const scrollToProducts = () => {
    document.getElementById("shop-products")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <main className="tesor-shop">

      {/* HERO BANNER */}
      <section className="shop-hero">
        <div className="shop-hero-photo" />
        <div className="shop-hero-shade" />

        <div className="shop-hero-inner">
          <span className="shop-eyebrow">
            SHOP OUR COLLECTION
          </span>

          <h1>
            Explore Our
            <br />
            <em>Curated Collection.</em>
          </h1>

          <p>
            A thoughtful selection of home décor, furniture
            and furnishings to bring beauty and comfort
            to your space.
          </p>

          <button
            className="shop-gold-button"
            onClick={scrollToProducts}
          >
            SHOP NOW <FiArrowRight />
          </button>
        </div>
      </section>


      {/* CATEGORY NAVIGATION */}
      <section className="shop-category-section">
        <div className="shop-section-heading shop-category-heading">
          <div>
            <h2>
              Shop by <em>Category</em>
            </h2>
          </div>

          <button
            className="shop-text-link"
            onClick={() => chooseCategory("All")}
          >
            EXPLORE ALL CATEGORIES <FiArrowRight />
          </button>
        </div>

        <div className="shop-category-list">
          {categories.map((category) => (
            <button
              key={category.name}
              className={`shop-category-item ${
                activeCategory === category.name ? "is-active" : ""
              }`}
              onClick={() => chooseCategory(category.name)}
            >
              <span className="shop-category-visual">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                />
              </span>
              <span className="shop-category-name">
                {category.name}
              </span>
            </button>
          ))}
        </div>
      </section>


      {/* COLLECTION SHOWCASE */}
      <section className="shop-collections-section">
        <div className="shop-collections-intro">
          <span className="shop-eyebrow">CURATED SPACES</span>

          <h2>
            Shop by
            <br />
            <em>Collections.</em>
          </h2>

          <p>
            Discover products by category and find the
            perfect pieces for your home.
          </p>

          <button
            className="shop-outline-button"
            onClick={() => chooseCategory("All")}
          >
            VIEW ALL CATEGORIES <FiArrowRight />
          </button>
        </div>

        <div className="shop-collection-grid">
          {collections.map((collection) => (
            <button
              key={collection.title}
              className="shop-collection-card"
              onClick={() => chooseCategory(collection.category)}
            >
              <img
                src={collection.image}
                alt={collection.title}
                loading="lazy"
              />

              <span className="shop-collection-overlay" />

              <span className="shop-collection-caption">
                {collection.title}
                <FiArrowRight />
              </span>
            </button>
          ))}
        </div>
      </section>


      {/* FEATURED PRODUCTS */}
      <section className="shop-products-section" id="shop-products">
        <div className="shop-products-top">
          <div>
            <span className="shop-eyebrow">OUR COLLECTION</span>
            <h2>
              Featured <em>Products</em>
            </h2>
          </div>

          <div className="shop-products-tools">
            <label className="shop-search-box">
              <FiSearch />
              <input
                type="search"
                placeholder="Search products"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                >
                  <FiX />
                </button>
              )}
            </label>

            <button
              className="shop-mobile-filter-button"
              onClick={() => setFiltersOpen(true)}
            >
              <FiSliders /> FILTER
            </button>
          </div>
        </div>

        <div className="shop-product-toolbar">
          <div className="shop-product-tabs">
            {["All", "Mandir", "Brass", "Furniture", "Wall Décor"].map(
              (category) => (
                <button
                  key={category}
                  className={activeCategory === category ? "active" : ""}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              )
            )}
          </div>

          <label className="shop-sort-control">
            <span>SORT BY</span>
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="name">Name</option>
            </select>
            <FiChevronDown />
          </label>
        </div>

        <div className="shop-product-layout">

          {/* FILTER SIDEBAR */}
          <aside className={`shop-filter-sidebar ${filtersOpen ? "open" : ""}`}>
            <div className="shop-filter-heading">
              <h3>Filter Products</h3>
              <button
                className="shop-filter-close"
                onClick={() => setFiltersOpen(false)}
                aria-label="Close filters"
              >
                <FiX />
              </button>
            </div>

            <div className="shop-filter-group">
              <h4>CATEGORY</h4>

              <label className="shop-filter-option">
                <input
                  type="radio"
                  name="shop-category"
                  checked={activeCategory === "All"}
                  onChange={() => setActiveCategory("All")}
                />
                <span>All Categories</span>
              </label>

              {categories.map((category) => (
                <label className="shop-filter-option" key={category.name}>
                  <input
                    type="radio"
                    name="shop-category"
                    checked={activeCategory === category.name}
                    onChange={() => setActiveCategory(category.name)}
                  />
                  <span>{category.name}</span>
                </label>
              ))}
            </div>

            <div className="shop-filter-group">
              <h4>SEARCH COLLECTION</h4>
              <label className="shop-filter-search">
                <FiSearch />
                <input
                  type="search"
                  placeholder="Search here"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                />
              </label>
            </div>

            <button
              className="shop-clear-filters"
              onClick={resetFilters}
            >
              CLEAR ALL FILTERS
            </button>

            <div className="shop-filter-help">
              <span>NEED HELP?</span>
              <p>
                Contact our team for product information and assistance.
              </p>
              <a href="/contact">
                CONTACT US <FiArrowUpRight />
              </a>
            </div>
          </aside>

          {/* PRODUCT GRID */}
          <div className="shop-product-results">
            <div className="shop-results-count">
              <span>
                Showing {visibleProducts.length} products
              </span>
              {activeCategory !== "All" && (
                <button onClick={() => setActiveCategory("All")}>
                  Clear category <FiX />
                </button>
              )}
            </div>

            {visibleProducts.length > 0 ? (
              <div className="shop-product-grid">
                {visibleProducts.map((product) => (
                  <article className="shop-product-card" key={product.id}>
                    <div className="shop-product-photo">
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                      />

                      <button
                        className={`shop-wishlist-button ${
                          wishlist.includes(product.id) ? "selected" : ""
                        }`}
                        onClick={() => toggleWishlist(product.id)}
                        aria-label={
                          wishlist.includes(product.id)
                            ? "Remove from wishlist"
                            : "Add to wishlist"
                        }
                      >
                        <FiHeart />
                      </button>

                      <span className="shop-product-tag">
                        {product.category}
                      </span>
                    </div>

                    <div className="shop-product-details">
                      <span className="shop-product-category">
                        {product.category}
                      </span>

                      <h3>{product.name}</h3>

                      <p>{product.description}</p>

                      <div className="shop-product-enquiry">
                        Price on enquiry
                      </div>

                      <a
                        href="/contact"
                        className="shop-enquiry-button"
                      >
                        ENQUIRE NOW <FiArrowRight />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="shop-no-results">
                <FiSearch />
                <h3>No products found</h3>
                <p>Try another category or search term.</p>
                <button
                  className="shop-outline-button"
                  onClick={resetFilters}
                >
                  CLEAR FILTERS
                </button>
              </div>
            )}
          </div>
        </div>
      </section>


      {/* SERVICE HIGHLIGHTS */}
      <section className="shop-services">
        {services.map((service) => (
          <div className="shop-service-item" key={service.title}>
            <span className="shop-service-icon">{service.icon}</span>
            <div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          </div>
        ))}
      </section>


      {/* FINAL BANNER */}
      <section className="shop-bottom-banner">
        <div className="shop-bottom-photo" />
        <div className="shop-bottom-shade" />

        <div className="shop-bottom-content">
          <span className="shop-eyebrow">
            A HOME THAT FEELS LIKE YOU
          </span>

          <h2>
            Style Your Home
            <br />
            with <em>TESOR.</em>
          </h2>

          <p>
            Discover timeless pieces that add character,
            comfort and elegance to your space.
          </p>

          <button
            className="shop-gold-button"
            onClick={scrollToProducts}
          >
            EXPLORE MORE <FiArrowRight />
          </button>
        </div>
      </section>

    </main>
  );
}
