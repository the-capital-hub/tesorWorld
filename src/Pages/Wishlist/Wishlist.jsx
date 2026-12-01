
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import {
  FiHeart,
  FiTrash2,
  FiArrowRight,
  FiShoppingBag,
  FiBookmark,
} from "react-icons/fi";

import productData from "../ProductDetails/productData";
import "./Wishlist.css";

const STORAGE_KEY = "tesorWishlist";

function getSavedWishlist() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function Wishlist() {
  const [wishlist, setWishlist] = useState(getSavedWishlist);
  const [sort, setSort] = useState("recent");

  // Sync Wishlist Across Components
  useEffect(() => {
    const syncWishlist = () => {
      setWishlist(getSavedWishlist());
    };

    window.addEventListener("tesorWishlistUpdated", syncWishlist);
    window.addEventListener("storage", syncWishlist);

    return () => {
      window.removeEventListener("tesorWishlistUpdated", syncWishlist);
      window.removeEventListener("storage", syncWishlist);
    };
  }, []);

  // Get Saved Products
  const savedProducts = useMemo(() => {
    const saved = productData.filter((product) =>
      wishlist.includes(product.id)
    );

    if (sort === "az") {
      return [...saved].sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    }

    if (sort === "za") {
      return [...saved].sort((a, b) =>
        b.name.localeCompare(a.name)
      );
    }

    return [...saved].reverse();
  }, [wishlist, sort]);

  // Remove Single Product
  const removeProduct = (id) => {
    const updated = wishlist.filter((item) => item !== id);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setWishlist(updated);

    window.dispatchEvent(new Event("tesorWishlistUpdated"));

    toast.success("Product removed from Wishlist");
  };

  // Clear All Products
  const clearWishlist = () => {
    if (wishlist.length === 0) return;

    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
    setWishlist([]);

    window.dispatchEvent(new Event("tesorWishlistUpdated"));

    toast.success("Wishlist cleared successfully");
  };

  return (
    <main className="tw-wishlist-page">

      {/* HERO SECTION */}
      <section className="tw-wishlist-hero">
        <div className="tw-wishlist-hero-overlay" />

        <div className="tw-wishlist-hero-content">
          <span className="tw-wishlist-eyebrow">
            YOUR PERSONAL COLLECTION
          </span>

          <h1>My Wishlist</h1>

          <p>
            Your Curated Selection from TESOR WORLD
          </p>

          <span className="tw-wishlist-divider" />
        </div>
      </section>

      {/* WISHLIST CONTENT */}
      <section className="tw-wishlist-container">

        <div className="tw-wishlist-heading">
          <div>
            <span className="tw-wishlist-small-label">
              SAVED FOR LATER
            </span>

            <h2>
              Saved Products ({savedProducts.length})
            </h2>

            <p>
              Keep your favourite designs close and find them whenever
              you need inspiration.
            </p>
          </div>

          {savedProducts.length > 0 && (
            <div className="tw-wishlist-controls">
              <label htmlFor="tw-wishlist-sort">
                Sort by:
              </label>

              <select
                id="tw-wishlist-sort"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="recent">Recently Added</option>
                <option value="az">Name: A to Z</option>
                <option value="za">Name: Z to A</option>
              </select>

              <button
                type="button"
                className="tw-clear-wishlist"
                onClick={clearWishlist}
              >
                Clear All
              </button>
            </div>
          )}
        </div>

        {/* SAVED PRODUCTS */}
        {savedProducts.length > 0 ? (
          <div className="tw-wishlist-grid">
            {savedProducts.map((product) => (
              <article
                className="tw-wishlist-card"
                key={product.id}
              >
                <div className="tw-wishlist-image-wrap">
                  <Link to={`/product/${product.slug}`}>
                    <img
                      src={product.images?.[0]}
                      alt={product.name}
                      loading="lazy"
                    />
                  </Link>

                  <span className="tw-wishlist-saved-tag">
                    <FiBookmark />
                    Saved
                  </span>

                  <button
                    type="button"
                    className="tw-wishlist-heart"
                    onClick={() => removeProduct(product.id)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    title="Remove from wishlist"
                  >
                    <FiHeart />
                  </button>
                </div>

                <div className="tw-wishlist-card-info">
                  <span className="tw-wishlist-category">
                    {product.category}
                  </span>

                  <h3>{product.name}</h3>

                  <p className="tw-wishlist-sku">
                    SKU: {product.sku}
                  </p>

                  <div className="tw-wishlist-card-actions">
                    <Link
                      to={`/product/${product.slug}`}
                      className="tw-wishlist-view-btn"
                    >
                      View Details
                      <FiArrowRight />
                    </Link>

                    <button
                      type="button"
                      className="tw-wishlist-remove-btn"
                      onClick={() => removeProduct(product.id)}
                      aria-label={`Delete ${product.name}`}
                      title="Remove product"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* EMPTY WISHLIST */
          <div className="tw-wishlist-empty">
            <div className="tw-empty-icon">
              <FiHeart />
            </div>

            <span className="tw-wishlist-eyebrow">
              YOUR COLLECTION AWAITS
            </span>

            <h2>Your Wishlist is Empty</h2>

            <p>
              Discover beautiful pieces for your space.
              Save the products you love and find them here whenever
              you return.
            </p>

            <Link
              to="/shop"
              className="tw-wishlist-explore-btn"
            >
              Explore Products
              <FiArrowRight />
            </Link>
          </div>
        )}

      </section>

      {/* KEEP EXPLORING */}
      {savedProducts.length > 0 && (
        <section className="tw-wishlist-explore">
          <div className="tw-explore-heart">
            <FiHeart />
          </div>

          <div className="tw-explore-copy">
            <h2>Keep Exploring</h2>

            <p>
              Discover more premium products and add your favourites
              to Wishlist.
            </p>
          </div>

          <Link
            to="/shop"
            className="tw-explore-button"
          >
            Explore More Products
            <FiArrowRight />
          </Link>
        </section>
      )}

      {/* BOTTOM NOTE */}
      <div className="tw-wishlist-note">
        <FiShoppingBag />

        <span>
          Thoughtfully selected. Beautifully curated. Exclusively TESOR WORLD.
        </span>
      </div>

    </main>
  );
}

export default Wishlist;
