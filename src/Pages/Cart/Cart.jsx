
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import {
  FiArrowLeft,
  FiArrowRight,
  FiHeart,
  FiMinus,
  FiPlus,
  FiShoppingBag,
  FiTrash2,
  FiTruck,
  FiShield,
  FiMessageCircle,
  FiInfo,
} from "react-icons/fi";

import productData from "../ProductDetails/productData";
import "./Cart.css";

const CART_KEY = "tesorCart";
const WHATSAPP_NUMBER = "919886048525"; // Confirm business number before launch.

/* =========================================
   LOCAL STORAGE
========================================= */

const readCart = () => {
  try {
    const saved = JSON.parse(
      localStorage.getItem(CART_KEY) || "[]"
    );

    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

/* =========================================
   PRICE FORMATTER
========================================= */

const formatPrice = (value) => {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return "Price on Request";
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
};

/* =========================================
   CART COMPONENT
========================================= */

export default function Cart() {
  const [cart, setCart] = useState(readCart);

  /* =========================================
     SYNC CART
  ========================================= */

  useEffect(() => {
    const syncCart = () => {
      setCart(readCart());
    };

    window.addEventListener("tesorCartUpdated", syncCart);
    window.addEventListener("storage", syncCart);

    return () => {
      window.removeEventListener("tesorCartUpdated", syncCart);
      window.removeEventListener("storage", syncCart);
    };
  }, []);

  /* =========================================
     SAVE CART
  ========================================= */

  const saveCart = (updatedCart) => {
    localStorage.setItem(
      CART_KEY,
      JSON.stringify(updatedCart)
    );

    setCart(updatedCart);

    window.dispatchEvent(
      new Event("tesorCartUpdated")
    );
  };

  /* =========================================
     ENRICH CART DATA
  ========================================= */

  const cartProducts = useMemo(() => {
    return cart.map((item) => {
      const originalProduct = productData.find(
        (product) => product.id === item.id
      );

      return {
        ...item,
        sku: item.sku || originalProduct?.sku || "",
        image:
          item.image ||
          originalProduct?.images?.[0] ||
          "/images/placeholder-product.webp",
        price:
          typeof item.price === "number"
            ? item.price
            : originalProduct?.price ?? null,
        quantity: Math.max(
          1,
          Math.min(99, Number(item.quantity) || 1)
        ),
      };
    });
  }, [cart]);

  /* =========================================
     ORDER SUMMARY
  ========================================= */

  const totalQuantity = cartProducts.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const hasUnpricedProducts = cartProducts.some(
    (item) =>
      typeof item.price !== "number" ||
      !Number.isFinite(item.price)
  );

  const subtotal = cartProducts.reduce(
    (total, item) => {
      if (typeof item.price !== "number") {
        return total;
      }

      return total + item.price * item.quantity;
    },
    0
  );

  /* =========================================
     UPDATE QUANTITY
  ========================================= */

  const updateQuantity = (id, variants, amount) => {
    const updatedCart = cart.map((item) => {
      const sameProduct =
        item.id === id &&
        JSON.stringify(item.variants || {}) ===
          JSON.stringify(variants || {});

      if (!sameProduct) return item;

      return {
        ...item,
        quantity: Math.max(
          1,
          Math.min(99, (Number(item.quantity) || 1) + amount)
        ),
      };
    });

    saveCart(updatedCart);
  };

  /* =========================================
     REMOVE PRODUCT
  ========================================= */

  const removeProduct = (id, variants) => {
    const updatedCart = cart.filter((item) => {
      const sameProduct =
        item.id === id &&
        JSON.stringify(item.variants || {}) ===
          JSON.stringify(variants || {});

      return !sameProduct;
    });

    saveCart(updatedCart);
    toast.success("Product removed from Cart");
  };

  /* =========================================
     CLEAR CART
  ========================================= */

  const clearCart = () => {
    if (cart.length === 0) return;

    saveCart([]);
    toast.success("Shopping Cart cleared");
  };

  /* =========================================
     WHATSAPP CHECKOUT
  ========================================= */

  const checkoutOnWhatsApp = () => {
    if (cartProducts.length === 0) {
      toast.error("Your Shopping Cart is empty");
      return;
    }

    const productMessages = cartProducts.map(
      (item, index) => {
        const selectedVariants = Object.entries(
          item.variants || {}
        )
          .map(([key, value]) => `${key}: ${value}`)
          .join(", ");

        return [
          `${index + 1}. ${item.name}`,
          `SKU: ${item.sku || "Not specified"}`,
          `Quantity: ${item.quantity}`,
          `Price: ${formatPrice(item.price)}`,
          selectedVariants
            ? `Options: ${selectedVariants}`
            : "",
          `Product: ${window.location.origin}/product/${item.slug}`,
        ]
          .filter(Boolean)
          .join("\n");
      }
    );

    const message = [
      "Hello TESOR WORLD,",
      "",
      "I would like to enquire about the following products:",
      "",
      ...productMessages,
      "",
      `Total Items: ${totalQuantity}`,
      `Subtotal: ${
        hasUnpricedProducts
          ? "To be confirmed"
          : formatPrice(subtotal)
      }`,
      "Delivery: To be confirmed",
      "",
      "Please share the final pricing, availability and delivery details.",
    ].join("\n");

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
     EMPTY CART
  ========================================= */

  if (cartProducts.length === 0) {
    return (
      <main className="tw-cart-page">

        <section className="tw-cart-hero">
          <div className="tw-cart-hero-content">
            <span className="tw-cart-eyebrow">
              YOUR SELECTION
            </span>

            <h1>Your Shopping Bag</h1>

            <p>
              Review your selected pieces and proceed to enquire
              or place your order.
            </p>
          </div>
        </section>

        <section className="tw-cart-empty">

          <div className="tw-cart-empty-icon">
            <FiShoppingBag />
          </div>

          <span className="tw-cart-eyebrow">
            YOUR COLLECTION AWAITS
          </span>

          <h2>Your Shopping Bag is Empty</h2>

          <p>
            Discover beautiful pieces for your home.
            Add your favourite products to your shopping bag
            and find them here.
          </p>

          <Link
            to="/shop"
            className="tw-cart-primary-btn"
          >
            Explore Collection
            <FiArrowRight />
          </Link>

        </section>

        <CartBenefits />

      </main>
    );
  }

  /* =========================================
     MAIN CART PAGE
  ========================================= */

  return (
    <main className="tw-cart-page">

      {/* HERO */}

      <section className="tw-cart-hero">
        <div className="tw-cart-hero-overlay" />

        <div className="tw-cart-hero-content">
          <span className="tw-cart-eyebrow">
            YOUR SELECTION
          </span>

          <h1>Your Shopping Bag</h1>

          <p>
            Review your selected pieces and proceed to enquire
            or place your order.
          </p>
        </div>
      </section>

      {/* CART CONTENT */}

      <section className="tw-cart-container">

        {/* LEFT CART ITEMS */}

        <div className="tw-cart-items-section">

          <div className="tw-cart-section-heading">

            <div>
              <span className="tw-cart-small-label">
                YOUR FAVOURITES
              </span>

              <h2>
                Cart Items ({cartProducts.length})
              </h2>
            </div>

            <button
              type="button"
              className="tw-cart-clear"
              onClick={clearCart}
            >
              <FiTrash2 />
              Clear Cart
            </button>

          </div>

          {/* PRODUCT LIST */}

          <div className="tw-cart-list">

            {cartProducts.map((item, index) => (
              <article
                className="tw-cart-item"
                key={`${item.id}-${index}`}
              >

                {/* IMAGE */}

                <Link
                  to={`/product/${item.slug}`}
                  className="tw-cart-image"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        "/images/placeholder-product.webp";
                    }}
                  />
                </Link>

                {/* DETAILS */}

                <div className="tw-cart-product-info">

                  <span className="tw-cart-category">
                    {item.category}
                  </span>

                  <Link
                    to={`/product/${item.slug}`}
                    className="tw-cart-product-name"
                  >
                    {item.name}
                  </Link>

                  {item.sku && (
                    <p className="tw-cart-sku">
                      SKU: {item.sku}
                    </p>
                  )}

                  {Object.entries(item.variants || {}).length > 0 && (
                    <div className="tw-cart-variants">
                      {Object.entries(item.variants).map(
                        ([key, value]) => (
                          <span key={key}>
                            {key}: {value}
                          </span>
                        )
                      )}
                    </div>
                  )}

                  <div className="tw-cart-mobile-price">
                    {formatPrice(item.price)}
                  </div>

                </div>

                {/* QUANTITY */}

                <div className="tw-cart-quantity">

                  <button
                    type="button"
                    aria-label={`Decrease ${item.name} quantity`}
                    disabled={item.quantity <= 1}
                    onClick={() =>
                      updateQuantity(
                        item.id,
                        item.variants,
                        -1
                      )
                    }
                  >
                    <FiMinus />
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    type="button"
                    aria-label={`Increase ${item.name} quantity`}
                    disabled={item.quantity >= 99}
                    onClick={() =>
                      updateQuantity(
                        item.id,
                        item.variants,
                        1
                      )
                    }
                  >
                    <FiPlus />
                  </button>

                </div>

                {/* PRICE */}

                <div className="tw-cart-item-price">
                  {formatPrice(item.price)}
                </div>

                {/* REMOVE */}

                <button
                  type="button"
                  className="tw-cart-remove"
                  onClick={() =>
                    removeProduct(item.id, item.variants)
                  }
                  aria-label={`Remove ${item.name} from cart`}
                  title="Remove product"
                >
                  <FiTrash2 />
                </button>

              </article>
            ))}

          </div>

          {/* CONTINUE SHOPPING */}

          <Link
            to="/shop"
            className="tw-cart-continue"
          >
            <FiArrowLeft />
            Continue Shopping
          </Link>

        </div>

        {/* RIGHT ORDER SUMMARY */}

        <aside className="tw-cart-summary">

          <span className="tw-cart-small-label">
            YOUR ORDER
          </span>

          <h2>Order Summary</h2>

          <div className="tw-cart-summary-line">
            <span>
              Subtotal ({totalQuantity} Items)
            </span>

            <strong>
              {hasUnpricedProducts
                ? "To be confirmed"
                : formatPrice(subtotal)}
            </strong>
          </div>

          <div className="tw-cart-summary-line">
            <span className="tw-cart-delivery-label">
              Estimated Delivery
              <FiInfo />
            </span>

            <span>To be confirmed</span>
          </div>

          <div className="tw-cart-summary-divider" />

          <div className="tw-cart-total">
            <h3>Total</h3>

            <strong>
              {hasUnpricedProducts
                ? "To be confirmed"
                : formatPrice(subtotal)}
            </strong>
          </div>

          {/* ENQUIRY CHECKOUT */}

          <button
            type="button"
            className="tw-cart-checkout"
            onClick={checkoutOnWhatsApp}
          >
            <FiShoppingBag />
            Proceed to Enquiry
          </button>

          {/* WHATSAPP BUTTON */}

          <button
            type="button"
            className="tw-cart-whatsapp"
            onClick={checkoutOnWhatsApp}
          >
            <FiMessageCircle />
            Enquire on WhatsApp
          </button>

          <p className="tw-cart-disclaimer">
            <FiInfo />

            <span>
              Final pricing, delivery timeline and availability
              will be confirmed by our team on enquiry.
            </span>
          </p>

        </aside>

      </section>

      {/* BENEFITS */}

      <CartBenefits />

    </main>
  );
}

/* =========================================
   CART BENEFITS
========================================= */

function CartBenefits() {
  return (
    <section className="tw-cart-benefits">

      <div className="tw-cart-benefit">

        <FiTruck />

        <div>
          <h3>Delivery Support</h3>
          <p>Across select locations</p>
        </div>

      </div>

      <div className="tw-cart-benefit">

        <FiMessageCircle />

        <div>
          <h3>Expert Assistance</h3>
          <p>For product and selection guidance</p>
        </div>

      </div>

      <div className="tw-cart-benefit">

        <FiShield />

        <div>
          <h3>Trusted Quality</h3>
          <p>Curated home and décor collection</p>
        </div>

      </div>

    </section>
  );
}
