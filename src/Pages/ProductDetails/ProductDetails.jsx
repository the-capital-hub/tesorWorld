
import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import {
  FiArrowRight,
  FiChevronRight,
  FiHeart,
  FiMinus,
  FiPlus,
  FiShoppingBag,
  FiTruck,
  FiShield,
  FiMessageCircle,
} from "react-icons/fi";

import productData from "./productData";
import "./ProductDetails.css";

const CART_KEY = "tesorCart";
const WISHLIST_KEY = "tesorWishlist";

// Confirm this business contact before launch.
const WHATSAPP_NUMBER = "919886048525";

/* =========================================
   LOCAL STORAGE HELPERS
========================================= */

const readList = (key) => {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
};

/* =========================================
   PRICE FORMATTER
========================================= */

const formatPrice = (value) => {
  if (typeof value !== "number") {
    return "Price on Request";
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
};

/* =========================================
   PRODUCT DETAILS COMPONENT
========================================= */

export default function ProductDetails() {
  const { slug } = useParams();

  const product = productData.find(
    (item) => item.slug === slug
  );

  /* =========================================
     STATES
  ========================================= */

  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("overview");
  const [variants, setVariants] = useState({});
  const [wishlist, setWishlist] = useState(() =>
    readList(WISHLIST_KEY)
  );

  /* =========================================
     RESET ON PRODUCT CHANGE
  ========================================= */

  useEffect(() => {
    setActiveImage(0);
    setQuantity(1);
    setVariants({});
    setActiveTab("overview");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [slug]);

  /* =========================================
     LIVE WISHLIST SYNC
  ========================================= */

  useEffect(() => {
    const syncWishlist = () => {
      setWishlist(readList(WISHLIST_KEY));
    };

    window.addEventListener(
      "tesorWishlistUpdated",
      syncWishlist
    );

    window.addEventListener("storage", syncWishlist);

    return () => {
      window.removeEventListener(
        "tesorWishlistUpdated",
        syncWishlist
      );

      window.removeEventListener("storage", syncWishlist);
    };
  }, []);

  /* =========================================
     RELATED PRODUCTS
  ========================================= */

  const related = useMemo(() => {
    if (!product) return [];

    return productData
      .filter(
        (item) =>
          item.category === product.category &&
          item.id !== product.id
      )
      .slice(0, 4);
  }, [product]);

  /* =========================================
     PRODUCT NOT FOUND
  ========================================= */

  if (!product) {
    return (
      <main className="pd-empty">
        <span className="pd-kicker">
          TESOR WORLD
        </span>

        <h1>Product Not Found</h1>

        <p>
          This product is not available in the current catalogue.
          Please explore our collection.
        </p>

        <Link
          className="pd-dark-btn"
          to="/shop"
        >
          Explore Collection
          <FiArrowRight />
        </Link>
      </main>
    );
  }

  /* =========================================
     PRODUCT DATA
  ========================================= */

  const images =
    product.images?.length > 0
      ? product.images
      : ["/images/placeholder-product.webp"];

  const wished = wishlist.includes(product.id);

  /* =========================================
     WISHLIST HANDLER
  ========================================= */

  const toggleWishlist = () => {
    const currentWishlist = readList(WISHLIST_KEY);

    const alreadySaved = currentWishlist.includes(product.id);

    const updated = alreadySaved
      ? currentWishlist.filter(
          (id) => id !== product.id
        )
      : [...currentWishlist, product.id];

    localStorage.setItem(
      WISHLIST_KEY,
      JSON.stringify(updated)
    );

    setWishlist(updated);

    window.dispatchEvent(
      new Event("tesorWishlistUpdated")
    );

    if (alreadySaved) {
      toast.success("Removed from Wishlist");
    } else {
      toast.success("Added to Wishlist");
    }
  };

  /* =========================================
     QUANTITY HANDLERS
  ========================================= */

  const decreaseQuantity = () => {
    setQuantity((current) =>
      Math.max(1, current - 1)
    );
  };

  const increaseQuantity = () => {
    setQuantity((current) =>
      Math.min(99, current + 1)
    );
  };

  /* =========================================
     VARIANT HANDLER
  ========================================= */

  const selectVariant = (label, option) => {
    setVariants((current) => ({
      ...current,
      [label]: option,
    }));
  };

  /* =========================================
     ADD TO CART
  ========================================= */

  const addToCart = () => {
    const cart = readList(CART_KEY);

    const variantKey = JSON.stringify(variants);

    const existingIndex = cart.findIndex(
      (item) =>
        item.id === product.id &&
        JSON.stringify(item.variants || {}) === variantKey
    );

    let updatedCart;

    if (existingIndex >= 0) {
      updatedCart = cart.map((item, index) =>
        index === existingIndex
          ? {
              ...item,
              quantity: (item.quantity || 1) + quantity,
            }
          : item
      );
    } else {
      const cartProduct = {
        id: product.id,
        slug: product.slug,
        name: product.name,
        category: product.category,
        image: images[0],
        price: product.price,
        quantity,
        variants,
      };

      updatedCart = [...cart, cartProduct];
    }

    localStorage.setItem(
      CART_KEY,
      JSON.stringify(updatedCart)
    );

    window.dispatchEvent(
      new Event("tesorCartUpdated")
    );

    toast.success("Added to your Shopping Bag");
  };

  /* =========================================
     WHATSAPP ENQUIRY
  ========================================= */

  const whatsapp = (request = "Product Enquiry") => {
    const selectedVariants = Object.entries(variants)
      .map(([key, value]) => `${key}: ${value}`)
      .join(", ");

    const message = [
      "Hello Tesor World,",
      "",
      "I would like to enquire about this product.",
      "",
      `Product: ${product.name}`,
      `SKU: ${product.sku}`,
      `Category: ${product.category}`,
      selectedVariants
        ? `Selected Options: ${selectedVariants}`
        : "",
      `Quantity: ${quantity}`,
      `Request: ${request}`,
      "",
      `Product Link: ${window.location.href}`,
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );
  };

  /* =========================================
     RENDER
  ========================================= */

  return (
    <main className="pd-page">

      {/* =====================================
          BREADCRUMB
      ===================================== */}

      <nav
        className="pd-crumb"
        aria-label="Breadcrumb"
      >
        <Link to="/">Home</Link>

        <FiChevronRight />

        <Link to="/shop">Shop</Link>

        <FiChevronRight />

        <span>{product.category}</span>

        <FiChevronRight />

        <b>{product.name}</b>
      </nav>

      {/* =====================================
          PRODUCT LAYOUT
      ===================================== */}

      <section className="pd-layout">

        {/* PRODUCT GALLERY */}

        <div className="pd-gallery">

          <div className="pd-hero-image">

            <img
              src={images[activeImage] || images[0]}
              alt={product.name}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src =
                  "/images/placeholder-product.webp";
              }}
            />

            {/* WISHLIST BUTTON */}

            <button
              type="button"
              className={`pd-heart ${
                wished ? "chosen" : ""
              }`}
              onClick={toggleWishlist}
              aria-label={
                wished
                  ? "Remove from wishlist"
                  : "Add to wishlist"
              }
              aria-pressed={wished}
            >
              <FiHeart />
            </button>

            {/* IMAGE NAVIGATION */}

            {images.length > 1 && (
              <div className="pd-image-controls">

                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() =>
                    setActiveImage(
                      (current) =>
                        (current - 1 + images.length) %
                        images.length
                    )
                  }
                >
                  ‹
                </button>

                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() =>
                    setActiveImage(
                      (current) =>
                        (current + 1) % images.length
                    )
                  }
                >
                  ›
                </button>

              </div>
            )}

          </div>

          {/* IMAGE THUMBNAILS */}

          {images.length > 1 && (
            <div className="pd-thumbs">

              {images.map((src, index) => (
                <button
                  type="button"
                  className={
                    index === activeImage ? "active" : ""
                  }
                  key={`${src}-${index}`}
                  onClick={() => setActiveImage(index)}
                  aria-label={`View product image ${index + 1}`}
                  aria-pressed={index === activeImage}
                >
                  <img
                    src={src}
                    alt={`${product.name} ${index + 1}`}
                    loading="lazy"
                  />
                </button>
              ))}

            </div>
          )}

        </div>

        {/* PRODUCT INFORMATION */}

        <div className="pd-product-info">

          <span className="pd-kicker">
            {product.category} COLLECTION
          </span>

          <h1>{product.name}</h1>

          <p className="pd-intro">
            {product.shortDescription}
          </p>

          {/* PRODUCT META */}

          <div className="pd-meta">
            <span>SKU: {product.sku}</span>

            <span>
              <i />
              {product.availability}
            </span>
          </div>

          {/* PRODUCT PRICE */}

          <div className="pd-price">
            {formatPrice(product.price)}
          </div>

          {product.oldPrice != null && (
            <del className="pd-old-price">
              {formatPrice(product.oldPrice)}
            </del>
          )}

          <p className="pd-price-hint">
            Final pricing and availability are confirmed by our team.
          </p>

          {/* PRODUCT VARIANTS */}

          {Object.entries(product.variants || {}).map(
            ([label, options]) => (
              <div
                className="pd-variant"
                key={label}
              >

                <div>
                  <strong>{label}</strong>

                  <span>
                    {variants[label] || "Select an option"}
                  </span>
                </div>

                <div className="pd-variant-options">

                  {options.map((option) => (
                    <button
                      type="button"
                      key={option}
                      className={
                        variants[label] === option
                          ? "selected"
                          : ""
                      }
                      onClick={() =>
                        selectVariant(label, option)
                      }
                      aria-pressed={
                        variants[label] === option
                      }
                    >
                      {option}
                    </button>
                  ))}

                </div>

              </div>
            )
          )}

          {/* QUANTITY AND CART */}

          <div className="pd-actions">

            <div className="pd-qty">

              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={decreaseQuantity}
                disabled={quantity <= 1}
              >
                <FiMinus />
              </button>

              <span>{quantity}</span>

              <button
                type="button"
                aria-label="Increase quantity"
                onClick={increaseQuantity}
                disabled={quantity >= 99}
              >
                <FiPlus />
              </button>

            </div>

            <button
              type="button"
              className="pd-add"
              onClick={addToCart}
            >
              <FiShoppingBag />
              Add to Cart
            </button>

          </div>

          {/* WHATSAPP ENQUIRY */}

          <button
            type="button"
            className="pd-whatsapp"
            onClick={() => whatsapp()}
          >
            <FiMessageCircle />
            Enquire on WhatsApp
          </button>

          <button
            type="button"
            className="pd-request"
            onClick={() =>
              whatsapp("Request more product information")
            }
          >
            Request More Information
            <FiArrowRight />
          </button>

          {/* TRUST INFORMATION */}

          <div className="pd-trust">

            <div>
              <FiTruck />

              <span>
                <b>Delivery Support</b>
                <small>
                  Confirm delivery options with our team
                </small>
              </span>
            </div>

            <div>
              <FiShield />

              <span>
                <b>Product Assistance</b>
                <small>
                  Help with specifications and selection
                </small>
              </span>
            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          PRODUCT DETAILS AND TABS
      ===================================== */}

      <section className="pd-details">

        <div className="pd-heading">

          <span className="pd-kicker">
            KNOW YOUR PRODUCT
          </span>

          <h2>Details That Matter</h2>

        </div>

        {/* TABS */}

        <div className="pd-tabs">

          <button
            type="button"
            className={
              activeTab === "overview" ? "active" : ""
            }
            onClick={() => setActiveTab("overview")}
          >
            Product Overview
          </button>

          <button
            type="button"
            className={
              activeTab === "specs" ? "active" : ""
            }
            onClick={() => setActiveTab("specs")}
          >
            Specifications
          </button>

          <button
            type="button"
            className={
              activeTab === "care" ? "active" : ""
            }
            onClick={() => setActiveTab("care")}
          >
            Care Instructions
          </button>

        </div>

        {/* TAB CONTENT */}

        <div className="pd-tab-content">

          {activeTab === "overview" && (
            <>
              <h3>Product Overview</h3>

              <p>
                {product.description ||
                  product.shortDescription}
              </p>

              {product.features?.length > 0 && (
                <ul>
                  {product.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              )}
            </>
          )}

          {activeTab === "specs" && (
            <div className="pd-specs">

              {product.specifications?.length > 0 ? (
                product.specifications.map(([key, value]) => (
                  <div key={key}>
                    <span>{key}</span>
                    <b>{value}</b>
                  </div>
                ))
              ) : (
                <p>
                  Please contact our team for product specifications.
                </p>
              )}

            </div>
          )}

          {activeTab === "care" && (
            <>
              <h3>Care Instructions</h3>

              <p>
                {product.care ||
                  "Please contact our team for product care instructions."}
              </p>
            </>
          )}

        </div>

      </section>

      {/* =====================================
          PERSONALIZED ASSISTANCE CTA
      ===================================== */}

      <section className="pd-cta">

        <div>

          <span className="pd-kicker">
            PERSONALISED ASSISTANCE
          </span>

          <h2>
            Need Help Choosing the Right Piece?
          </h2>

          <p>
            Connect with the Tesor World team for product details,
            options and availability.
          </p>

        </div>

        <button
          type="button"
          onClick={() =>
            whatsapp("Personalised product assistance")
          }
        >
          Talk to Our Team
          <FiArrowRight />
        </button>

      </section>

      {/* =====================================
          RELATED PRODUCTS
      ===================================== */}

      {related.length > 0 && (
        <section className="pd-related">

          <div className="pd-heading">

            <span className="pd-kicker">
              CONTINUE EXPLORING
            </span>

            <h2>
              More From {product.category}
            </h2>

          </div>

          <div className="pd-related-grid">

            {related.map((item) => (
              <Link
                to={`/product/${item.slug}`}
                key={item.id}
              >

                <img
                  src={
                    item.images?.[0] ||
                    "/images/placeholder-product.webp"
                  }
                  alt={item.name}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      "/images/placeholder-product.webp";
                  }}
                />

                <span>{item.category}</span>

                <h3>{item.name}</h3>

                <p>{formatPrice(item.price)}</p>

              </Link>
            ))}

          </div>

        </section>
      )}

    </main>
  );
}
