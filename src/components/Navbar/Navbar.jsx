
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FiSearch,
  FiHeart,
  FiShoppingBag,
  FiUser,
  FiMenu,
  FiX,
  FiChevronDown,
  FiChevronRight,
  FiArrowRight,
  FiArrowUpRight,
} from "react-icons/fi";

import "./Navbar.css";

/* =========================================
   STORAGE KEYS
========================================= */

const WISHLIST_KEY = "tesorWishlist";
const CART_KEY = "tesorCart";

/* =========================================
   GET WISHLIST COUNT
========================================= */

const getWishlistCount = () => {
  try {
    const saved = JSON.parse(
      localStorage.getItem(WISHLIST_KEY) || "[]"
    );

    return Array.isArray(saved) ? saved.length : 0;
  } catch {
    return 0;
  }
};

/* =========================================
   GET CART COUNT
========================================= */

const getCartCount = () => {
  try {
    const saved = JSON.parse(
      localStorage.getItem(CART_KEY) || "[]"
    );

    if (!Array.isArray(saved)) return 0;

    return saved.reduce((total, item) => {
      return total + Math.max(
        0,
        Number(item.quantity) || 1
      );
    }, 0);
  } catch {
    return 0;
  }
};

/* =========================================
   CATEGORY DATA
========================================= */

const categories = [
  {
    title: "Home Mandirs",
    path: "/shop/mandir",
    icon: "⌂",
  },
  {
    title: "Brass Collection",
    path: "/shop/brass",
    icon: "✧",
  },
  {
    title: "Sofas",
    path: "/shop/sofa",
    icon: "▱",
  },
  {
    title: "Furniture",
    path: "/shop/furniture",
    icon: "▰",
  },
  {
    title: "Garden Décor",
    path: "/shop/garden",
    icon: "❋",
  },
  {
    title: "Wall Décor",
    path: "/shop/wall-decor",
    icon: "◇",
  },
  {
    title: "Home Fragrances",
    path: "/shop/home-fragrances",
    icon: "♧",
  },
  {
    title: "Curtains & Blinds",
    path: "/shop/curtains-blinds",
    icon: "▤",
  },
  {
    title: "Tableware",
    path: "/shop/tableware",
    icon: "◉",
  },
  {
    title: "Wallpapers",
    path: "/shop/wallpaper",
    icon: "▧",
  },
  {
    title: "Paintings",
    path: "/shop/paintings",
    icon: "▨",
  },
  {
    title: "Wooden Flooring",
    path: "/shop/wooden-flooring",
    icon: "▥",
  },
  {
    title: "Mattresses",
    path: "/shop/mattress",
    icon: "▰",
  },
];

/* =========================================
   PROFESSIONAL LINKS
========================================= */

const professionalLinks = [
  {
    title: "Interior Designers",
    path: "/professionals/interior-designers",
  },
  {
    title: "Architects",
    path: "/professionals/architects",
  },
  {
    title: "Bulk Orders",
    path: "/professionals/bulk-orders",
  },
];

/* =========================================
   NAVBAR COMPONENT
========================================= */

function Navbar() {
  const navigate = useNavigate();

  /* =========================================
     STATES
  ========================================= */

  const [mobileOpen, setMobileOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [professionalOpen, setProfessionalOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [wishlistCount, setWishlistCount] = useState(
    getWishlistCount
  );

  const [cartCount, setCartCount] = useState(
    getCartCount
  );

  /* =========================================
     LIVE CART AND WISHLIST COUNTS
  ========================================= */

  useEffect(() => {
    const updateCounts = () => {
      setWishlistCount(getWishlistCount());
      setCartCount(getCartCount());
    };

    // Initial count update
    updateCounts();

    // Wishlist changes inside the application
    window.addEventListener(
      "tesorWishlistUpdated",
      updateCounts
    );

    // Cart changes inside the application
    window.addEventListener(
      "tesorCartUpdated",
      updateCounts
    );

    // Changes from other browser tabs
    window.addEventListener(
      "storage",
      updateCounts
    );

    return () => {
      window.removeEventListener(
        "tesorWishlistUpdated",
        updateCounts
      );

      window.removeEventListener(
        "tesorCartUpdated",
        updateCounts
      );

      window.removeEventListener(
        "storage",
        updateCounts
      );
    };
  }, []);

  /* =========================================
     CLOSE MOBILE MENU
  ========================================= */

  const closeMobile = () => {
    setMobileOpen(false);
    setShopOpen(false);
    setProfessionalOpen(false);
    setSearchOpen(false);
  };

  /* =========================================
     SEARCH HANDLER
  ========================================= */

  const handleSearch = (e) => {
    e.preventDefault();

    const query = searchQuery.trim();

    if (!query) return;

    navigate(
      `/shop?search=${encodeURIComponent(query)}`
    );

    setSearchOpen(false);
    setSearchQuery("");
  };

  /* =========================================
     CATEGORY NAVIGATION HANDLER
  ========================================= */

  const handleCategoryClick = () => {
    setShopOpen(false);
    setProfessionalOpen(false);
    setMobileOpen(false);
  };

  /* =========================================
     RENDER
  ========================================= */

  return (
    <header className="tw-header">

      {/* =====================================
          MAIN NAVBAR
      ===================================== */}

      <div className="tw-navbar">

        <div className="tw-nav-container">

          {/* MOBILE MENU BUTTON */}

          <button
            type="button"
            className="tw-mobile-menu"
            onClick={() =>
              setMobileOpen((prev) => !prev)
            }
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <FiX /> : <FiMenu />}
          </button>

          {/* LOGO */}

          <Link
            to="/"
            className="tw-logo"
            onClick={closeMobile}
          >
            <img
              src="/images/logo1.png"
              alt="Tesor World"
            />
          </Link>

          {/* =================================
              DESKTOP NAVIGATION
          ================================= */}

          <nav className="tw-desktop-nav">

            <Link
              to="/"
              className="tw-nav-link"
            >
              Home
            </Link>

            <Link
              to="/about"
              className="tw-nav-link"
            >
              About Us
            </Link>

            {/* SHOP MEGA MENU */}

            <div
              className={`tw-nav-dropdown ${
                shopOpen ? "active" : ""
              }`}
              onMouseEnter={() => setShopOpen(true)}
              onMouseLeave={() => setShopOpen(false)}
            >

              <button
                type="button"
                className="tw-nav-link tw-dropdown-trigger"
                onClick={() =>
                  setShopOpen((prev) => !prev)
                }
                aria-expanded={shopOpen}
              >
                Shop
                <FiChevronDown />
              </button>

              <div className="tw-mega-menu">

                {/* FEATURE CONTENT */}

                <div className="tw-mega-feature">

                  <div className="tw-mega-feature-content">

                    <span>
                      THE TESOR COLLECTION
                    </span>

                    <h3>
                      Discover the Art
                      of Beautiful Living
                    </h3>

                    <p>
                      Thoughtfully selected pieces
                      for extraordinary spaces.
                    </p>

                    <Link
                      to="/shop"
                      className="tw-mega-explore"
                      onClick={handleCategoryClick}
                    >
                      Explore Collection
                      <FiArrowRight />
                    </Link>

                  </div>

                </div>

                {/* CATEGORY LINKS */}

                <div className="tw-mega-categories">

                  <div className="tw-mega-heading">

                    <span>
                      EXPLORE OUR COLLECTIONS
                    </span>

                    <h3>
                      Shop by Category
                    </h3>

                  </div>

                  <div className="tw-category-grid">

                    {categories.map((category) => (
                      <Link
                        key={category.path}
                        to={category.path}
                        className="tw-category-link"
                        onClick={handleCategoryClick}
                      >

                        <span className="tw-category-icon">
                          {category.icon}
                        </span>

                        <span>
                          {category.title}
                        </span>

                        <FiArrowUpRight className="tw-category-arrow" />

                      </Link>
                    ))}

                  </div>

                  <Link
                    to="/shop"
                    className="tw-all-categories"
                    onClick={handleCategoryClick}
                  >
                    View All Collections
                    <FiArrowRight />
                  </Link>

                </div>

              </div>

            </div>

            {/* PROFESSIONALS DROPDOWN */}

            <div
              className="tw-nav-dropdown tw-professional-dropdown"
              onMouseEnter={() =>
                setProfessionalOpen(true)
              }
              onMouseLeave={() =>
                setProfessionalOpen(false)
              }
            >

              <button
                type="button"
                className="tw-nav-link tw-dropdown-trigger"
                onClick={() =>
                  setProfessionalOpen((prev) => !prev)
                }
                aria-expanded={professionalOpen}
              >
                For Professionals
                <FiChevronDown />
              </button>

              <div className="tw-professional-menu">

                {professionalLinks.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() =>
                      setProfessionalOpen(false)
                    }
                  >
                    {item.title}
                    <FiChevronRight />
                  </Link>
                ))}

              </div>

            </div>

            <Link
              to="/gift-cards"
              className="tw-nav-link"
            >
              Gift Cards
            </Link>

            <Link
              to="/blogs"
              className="tw-nav-link"
            >
              Journal
            </Link>

          </nav>

          {/* =================================
              NAVBAR ACTIONS
          ================================= */}

          <div className="tw-nav-actions">

            {/* SEARCH */}

            <button
              type="button"
              className={`tw-action-btn ${
                searchOpen ? "active" : ""
              }`}
              onClick={() =>
                setSearchOpen((prev) => !prev)
              }
              aria-label="Search"
              aria-expanded={searchOpen}
            >
              {searchOpen ? <FiX /> : <FiSearch />}
            </button>

            {/* WISHLIST */}

            <Link
              to="/wishlist"
              className="tw-action-btn tw-count-wrapper"
              aria-label={`Wishlist (${wishlistCount})`}
              title="Wishlist"
            >
              <FiHeart />

              <span className="tw-count">
                {wishlistCount}
              </span>
            </Link>

            {/* ACCOUNT */}

            <Link
              to="/account"
              className="tw-action-btn tw-account-btn"
              aria-label="My Account"
              title="My Account"
            >
              <FiUser />
            </Link>

            {/* CART */}

            <Link
              to="/cart"
              className="tw-action-btn tw-count-wrapper"
              aria-label={`Shopping Cart (${cartCount})`}
              title="Shopping Cart"
            >
              <FiShoppingBag />

              <span className="tw-count">
                {cartCount}
              </span>
            </Link>

          </div>

        </div>

      </div>

      {/* =====================================
          SEARCH PANEL
      ===================================== */}

      <div
        className={`tw-search-panel ${
          searchOpen ? "show" : ""
        }`}
      >

        <form onSubmit={handleSearch}>

          <FiSearch />

          <input
            type="search"
            placeholder="Search furniture, home décor, mandirs..."
            value={searchQuery}
            onChange={(e) =>
              setSearchQuery(e.target.value)
            }
            autoFocus={searchOpen}
          />

          <button type="submit">
            Search
          </button>

        </form>

      </div>

      {/* =====================================
          MOBILE NAVIGATION
      ===================================== */}

      <div
        className={`tw-mobile-overlay ${
          mobileOpen ? "show" : ""
        }`}
      >

        <nav className="tw-mobile-nav">

          <Link
            to="/"
            onClick={closeMobile}
          >
            Home
          </Link>

          <Link
            to="/about"
            onClick={closeMobile}
          >
            About Us
          </Link>

          {/* MOBILE SHOP DROPDOWN */}

          <div className="tw-mobile-dropdown">

            <button
              type="button"
              onClick={() =>
                setShopOpen((prev) => !prev)
              }
              aria-expanded={shopOpen}
            >
              Shop
              <FiChevronDown />
            </button>

            {shopOpen && (
              <div className="tw-mobile-submenu">

                <Link
                  to="/shop"
                  onClick={closeMobile}
                >
                  All Collections
                </Link>

                {categories.map((category) => (
                  <Link
                    key={category.path}
                    to={category.path}
                    onClick={closeMobile}
                  >
                    {category.title}
                  </Link>
                ))}

              </div>
            )}

          </div>

          {/* MOBILE PROFESSIONAL DROPDOWN */}

          <div className="tw-mobile-dropdown">

            <button
              type="button"
              onClick={() =>
                setProfessionalOpen((prev) => !prev)
              }
              aria-expanded={professionalOpen}
            >
              For Professionals
              <FiChevronDown />
            </button>

            {professionalOpen && (
              <div className="tw-mobile-submenu">

                {professionalLinks.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={closeMobile}
                  >
                    {item.title}
                  </Link>
                ))}

              </div>
            )}

          </div>

          <Link
            to="/gift-cards"
            onClick={closeMobile}
          >
            Gift Cards
          </Link>

          <Link
            to="/blogs"
            onClick={closeMobile}
          >
            Journal
          </Link>

          <Link
            to="/contact"
            onClick={closeMobile}
          >
            Contact Us
          </Link>

          {/* MOBILE EXTRA LINKS */}

          <div className="tw-mobile-extra">

            <Link
              to="/wishlist"
              onClick={closeMobile}
            >
              <FiHeart />
              Wishlist ({wishlistCount})
            </Link>

            <Link
              to="/cart"
              onClick={closeMobile}
            >
              <FiShoppingBag />
              Cart ({cartCount})
            </Link>

          </div>

        </nav>

      </div>

    </header>
  );
}

export default Navbar;
