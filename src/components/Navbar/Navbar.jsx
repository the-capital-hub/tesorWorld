
import { useState } from "react";
import { Link } from "react-router-dom";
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
    title: "Furniture & Sofas",
    path: "/shop/sofa",
    icon: "▱",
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
    path: "/shop/wallpapers",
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
    path: "/shop/mattresses",
    icon: "▰",
  },
];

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

function Navbar({ cartCount = 0, wishlistCount = 0 }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [professionalOpen, setProfessionalOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const closeMobile = () => {
    setMobileOpen(false);
    setShopOpen(false);
    setProfessionalOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (searchQuery.trim()) {
      window.location.href =
        `/shop?search=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <header className="tw-header">

      {/* Announcement Bar */}
      

      {/* Main Navbar */}
      <div className="tw-navbar">
        <div className="tw-nav-container">

          {/* Mobile Menu Button */}
          <button
            className="tw-mobile-menu"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <FiX /> : <FiMenu />}
          </button>

          {/* Logo */}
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

          {/* Desktop Navigation */}
          <nav className="tw-desktop-nav">

            <Link to="/" className="tw-nav-link">
              Home
            </Link>

            <Link to="/about" className="tw-nav-link">
              About Us
            </Link>

            {/* Shop Mega Menu */}
            <div
              className={`tw-nav-dropdown ${shopOpen ? "active" : ""}`}
              onMouseEnter={() => setShopOpen(true)}
              onMouseLeave={() => setShopOpen(false)}
            >
              <button
                className="tw-nav-link tw-dropdown-trigger"
                onClick={() => setShopOpen(!shopOpen)}
                aria-expanded={shopOpen}
              >
                Shop <FiChevronDown />
              </button>

              <div className="tw-mega-menu">

                <div className="tw-mega-feature">
                  <div className="tw-mega-feature-content">
                    <span>THE TESOR COLLECTION</span>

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
                      onClick={() => setShopOpen(false)}
                    >
                      Explore Collection
                      <FiArrowRight />
                    </Link>
                  </div>
                </div>

                <div className="tw-mega-categories">
                  <div className="tw-mega-heading">
                    <span>EXPLORE OUR COLLECTIONS</span>
                    <h3>Shop by Category</h3>
                  </div>

                  <div className="tw-category-grid">
                    {categories.map((category) => (
                      <Link
                        key={category.path}
                        to={category.path}
                        className="tw-category-link"
                        onClick={() => setShopOpen(false)}
                      >
                        <span className="tw-category-icon">
                          {category.icon}
                        </span>

                        <span>{category.title}</span>

                        <FiArrowUpRight className="tw-category-arrow" />
                      </Link>
                    ))}
                  </div>

                  <Link
                    to="/shop"
                    className="tw-all-categories"
                    onClick={() => setShopOpen(false)}
                  >
                    View All Collections
                    <FiArrowRight />
                  </Link>
                </div>

              </div>
            </div>

            {/* Professionals Dropdown */}
            <div
              className="tw-nav-dropdown tw-professional-dropdown"
              onMouseEnter={() => setProfessionalOpen(true)}
              onMouseLeave={() => setProfessionalOpen(false)}
            >
              <button
                className="tw-nav-link tw-dropdown-trigger"
                onClick={() =>
                  setProfessionalOpen(!professionalOpen)
                }
                aria-expanded={professionalOpen}
              >
                For Professionals <FiChevronDown />
              </button>

              <div className="tw-professional-menu">
                {professionalLinks.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setProfessionalOpen(false)}
                  >
                    {item.title}
                    <FiChevronRight />
                  </Link>
                ))}
              </div>
            </div>

            <Link to="/gift-cards" className="tw-nav-link">
              Gift Cards
            </Link>

            <Link to="/blogs" className="tw-nav-link">
              Journal
            </Link>

          </nav>

          {/* Navbar Actions */}
          <div className="tw-nav-actions">

            <button
              className={`tw-action-btn ${searchOpen ? "active" : ""}`}
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search"
            >
              {searchOpen ? <FiX /> : <FiSearch />}
            </button>

            <Link
              to="/wishlist"
              className="tw-action-btn tw-count-wrapper"
              aria-label="Wishlist"
            >
              <FiHeart />
              <span className="tw-count">{wishlistCount}</span>
            </Link>

            <Link
              to="/account"
              className="tw-action-btn tw-account-btn"
              aria-label="My Account"
            >
              <FiUser />
            </Link>

            <Link
              to="/cart"
              className="tw-action-btn tw-count-wrapper"
              aria-label="Shopping Cart"
            >
              <FiShoppingBag />
              <span className="tw-count">{cartCount}</span>
            </Link>

          </div>

        </div>
      </div>

      {/* Search Panel */}
      <div className={`tw-search-panel ${searchOpen ? "show" : ""}`}>
        <form onSubmit={handleSearch}>
          <FiSearch />

          <input
            type="search"
            placeholder="Search furniture, home décor, mandirs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus={searchOpen}
          />

          <button type="submit">
            Search
          </button>
        </form>
      </div>

      {/* Mobile Navigation */}
      <div className={`tw-mobile-overlay ${mobileOpen ? "show" : ""}`}>
        <nav className="tw-mobile-nav">

          <Link to="/" onClick={closeMobile}>
            Home
          </Link>

          <Link to="/about" onClick={closeMobile}>
            About Us
          </Link>

          <div className="tw-mobile-dropdown">
            <button
              onClick={() => setShopOpen(!shopOpen)}
              aria-expanded={shopOpen}
            >
              Shop
              <FiChevronDown />
            </button>

            {shopOpen && (
              <div className="tw-mobile-submenu">
                <Link to="/shop" onClick={closeMobile}>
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

          <div className="tw-mobile-dropdown">
            <button
              onClick={() =>
                setProfessionalOpen(!professionalOpen)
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

          <Link to="/gift-cards" onClick={closeMobile}>
            Gift Cards
          </Link>

          <Link to="/blogs" onClick={closeMobile}>
            Journal
          </Link>

          <Link to="/contact" onClick={closeMobile}>
            Contact Us
          </Link>

          <div className="tw-mobile-extra">
            <Link to="/wishlist" onClick={closeMobile}>
              <FiHeart /> Wishlist ({wishlistCount})
            </Link>

            <Link to="/cart" onClick={closeMobile}>
              <FiShoppingBag /> Cart ({cartCount})
            </Link>
          </div>

        </nav>
      </div>

    </header>
  );
}

export default Navbar;
