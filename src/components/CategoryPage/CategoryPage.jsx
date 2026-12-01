
import { useMemo, useState } from "react";
import {
  FiArrowRight,
  FiCheck,
  FiChevronDown,
  FiHeart,
  FiMessageCircle,
  FiSliders,
  FiX,
} from "react-icons/fi";
import "./CategoryPage.css";

const WHATSAPP_NUMBER = ""; // Add verified business WhatsApp number

function CategoryPage({ data }) {
  const [filters, setFilters] = useState({
    material: [],
    size: [],
    style: [],
  });

  const [sortBy, setSortBy] = useState("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("tesorWishlist")) || [];
    } catch {
      return [];
    }
  });

  const filteredProducts = useMemo(() => {
    let result = data.products.filter((product) => {
      return Object.entries(filters).every(([key, selected]) => {
        return selected.length === 0 || selected.includes(product[key]);
      });
    });

    if (sortBy === "name-asc") {
      result = [...result].sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    }

    if (sortBy === "name-desc") {
      result = [...result].sort((a, b) =>
        b.name.localeCompare(a.name)
      );
    }

    return result;
  }, [data.products, filters, sortBy]);

  const toggleFilter = (group, value) => {
    setFilters((previous) => {
      const selected = previous[group];

      return {
        ...previous,
        [group]: selected.includes(value)
          ? selected.filter((item) => item !== value)
          : [...selected, value],
      };
    });
  };

  const clearFilters = () => {
    setFilters({
      material: [],
      size: [],
      style: [],
    });
  };

  const toggleWishlist = (productId) => {
    setWishlist((previous) => {
      const updated = previous.includes(productId)
        ? previous.filter((id) => id !== productId)
        : [...previous, productId];

      localStorage.setItem("tesorWishlist", JSON.stringify(updated));
      return updated;
    });
  };

  const enquireProduct = (product) => {
    const message = `Hello TESOR WORLD, I would like to enquire about ${product.name}. Please share more details.`;
    const url = WHATSAPP_NUMBER
      ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
      : `https://wa.me/?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  const enquiryLink = (message) => {
    const url = WHATSAPP_NUMBER
      ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
      : `https://wa.me/?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  const FilterGroup = ({ title, group, options }) => (
    <div className="mandir-filter-group">
      <h4>{title}</h4>

      {options.map((option) => (
        <label className="mandir-filter-option" key={option}>
          <input
            type="checkbox"
            checked={filters[group].includes(option)}
            onChange={() => toggleFilter(group, option)}
          />
          <span className="mandir-custom-checkbox">
            <FiCheck />
          </span>
          <span>{option}</span>
        </label>
      ))}
    </div>
  );

  return (
    <main className="category-page mandir-page">
      {/* HERO */}
      <section
        className="mandir-hero"
        style={{ backgroundImage: `url("${data.heroImage}")` }}
      >
        <div className="mandir-hero-overlay" />

        <div className="mandir-container mandir-hero-content">
          <span className="mandir-eyebrow">{data.eyebrow}</span>

          <h1>{data.heading}</h1>

          <p>{data.description}</p>

          <a href="#mandir-products" className="mandir-gold-button">
            EXPLORE COLLECTION <FiArrowRight />
          </a>
        </div>

        <div className="mandir-hero-bottom">
          <span>TESOR WORLD</span>
          <span>01 / SACRED COLLECTION</span>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="mandir-trust-strip">
        <div className="mandir-container mandir-trust-grid">
          {data.trustPoints.map((point, index) => (
            <div className="mandir-trust-item" key={point}>
              <span className="mandir-trust-number">
                0{index + 1}
              </span>
              <span>{point}</span>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCT LISTING */}
      <section className="mandir-products-section" id="mandir-products">
        <div className="mandir-container">
          <div className="mandir-section-heading">
            <div>
              <span className="mandir-eyebrow">CURATED FOR YOUR HOME</span>
              <h2>Explore Our Mandir Collection</h2>
              <p>
                Find a design that complements your space and personal style.
              </p>
            </div>

            <button
              className="mandir-mobile-filter-button"
              onClick={() => setMobileFiltersOpen(true)}
            >
              <FiSliders /> Filters
            </button>
          </div>

          <div className="mandir-shop-layout">
            <aside
              className={`mandir-sidebar ${
                mobileFiltersOpen ? "is-open" : ""
              }`}
            >
              <div className="mandir-sidebar-top">
                <h3>Refine Selection</h3>
                <button onClick={clearFilters}>Clear All</button>
                <button
                  className="mandir-close-filter"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                >
                  <FiX />
                </button>
              </div>

              <FilterGroup
                title="Material"
                group="material"
                options={data.filters.material}
              />

              <FilterGroup
                title="Size"
                group="size"
                options={data.filters.size}
              />

              <FilterGroup
                title="Style"
                group="style"
                options={data.filters.style}
              />

              <button
                className="mandir-apply-filters"
                onClick={() => setMobileFiltersOpen(false)}
              >
                Apply Filters
              </button>
            </aside>

            {mobileFiltersOpen && (
              <button
                className="mandir-filter-backdrop"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
              />
            )}

            <div className="mandir-product-area">
              <div className="mandir-product-toolbar">
                <span>
                  Showing <strong>{filteredProducts.length}</strong> products
                </span>

                <label className="mandir-sort">
                  <span>Sort By</span>
                  <select
                    value={sortBy}
                    onChange={(event) => setSortBy(event.target.value)}
                  >
                    <option value="featured">Featured</option>
                    <option value="name-asc">Name: A to Z</option>
                    <option value="name-desc">Name: Z to A</option>
                  </select>
                  <FiChevronDown />
                </label>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="mandir-product-grid">
                  {filteredProducts.map((product) => (
                    <article className="mandir-product-card" key={product.id}>
                      <div className="mandir-product-image">
                        <img
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                        />

                        <button
                          className={`mandir-wishlist ${
                            wishlist.includes(product.id) ? "active" : ""
                          }`}
                          onClick={() => toggleWishlist(product.id)}
                          aria-label="Toggle wishlist"
                        >
                          <FiHeart />
                        </button>

                        <button
                          className="mandir-quick-enquiry"
                          onClick={() => enquireProduct(product)}
                        >
                          Enquire Now <FiArrowRight />
                        </button>
                      </div>

                      <div className="mandir-product-info">
                        <span>{product.category}</span>
                        <h3>{product.name}</h3>

                        <div className="mandir-product-meta">
                          <span>{product.material}</span>
                          <span>{product.size}</span>
                        </div>

                        <button
                          className="mandir-product-link"
                          onClick={() => enquireProduct(product)}
                        >
                          REQUEST DETAILS <FiArrowRight />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="mandir-empty-state">
                  <h3>No matching products found</h3>
                  <p>Try changing your filters to explore more designs.</p>
                  <button onClick={clearFilters}>Clear Filters</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CUSTOM DESIGN BANNER */}
      <section className="mandir-custom-section">
        <div className="mandir-custom-image">
          <img src={data.customSection.image} alt="Custom mandir design" />
        </div>

        <div className="mandir-custom-content">
          <span className="mandir-eyebrow">
            {data.customSection.eyebrow}
          </span>

          <h2>{data.customSection.title}</h2>
          <p>{data.customSection.description}</p>

          <button
            className="mandir-dark-button"
            onClick={() =>
              enquiryLink(
                "Hello TESOR WORLD, I am interested in a custom mandir design. Please assist me."
              )
            }
          >
            REQUEST CUSTOM DESIGN <FiArrowRight />
          </button>
        </div>
      </section>

      {/* GALLERY */}
      <section className="mandir-gallery-section">
        <div className="mandir-container">
          <div className="mandir-gallery-heading">
            <span className="mandir-eyebrow">DESIGNED FOR BEAUTIFUL HOMES</span>
            <h2>Mandir in Beautiful Homes</h2>
            <p>
              Inspiration for creating a peaceful and personal prayer space.
            </p>
          </div>

          <div className="mandir-gallery-grid">
            {data.gallery.map((image, index) => (
              <div className="mandir-gallery-image" key={image}>
                <img
                  src={image}
                  alt={`Mandir interior inspiration ${index + 1}`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONSULTATION CTA */}
      <section className="mandir-consultation">
        <div className="mandir-container mandir-consultation-inner">
          <div>
            <span className="mandir-eyebrow">LET US HELP YOU</span>
            <h2>Need Help Choosing a Mandir?</h2>
            <p>
              Connect with our team to discuss designs, materials and
              requirements for your home.
            </p>
          </div>

          <button
            className="mandir-gold-button"
            onClick={() =>
              enquiryLink(
                "Hello TESOR WORLD, I need help choosing a mandir for my home."
              )
            }
          >
            <FiMessageCircle /> TALK TO OUR TEAM <FiArrowRight />
          </button>
        </div>
      </section>
    </main>
  );
}

export default CategoryPage;
