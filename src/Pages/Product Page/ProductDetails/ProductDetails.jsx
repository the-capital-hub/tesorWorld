import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowRight, FiChevronRight, FiHeart, FiMinus, FiPlus, FiShoppingBag, FiTruck, FiShield, FiMessageCircle } from "react-icons/fi";
import productData from "./productData";
import "./ProductDetails.css";

const CART_KEY = "tesorCart";
const WISHLIST_KEY = "tesorWishlist";
const WHATSAPP_NUMBER = "919886048525"; // Confirm this business contact before launch.

const readList = (key) => {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch { return []; }
};
const formatPrice = (value) => typeof value === "number"
  ? new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value)
  : "Price on Request";

export default function ProductDetails() {
  const { slug } = useParams();
  const product = productData.find((item) => item.slug === slug);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("overview");
  const [variants, setVariants] = useState({});
  const [wishlist, setWishlist] = useState(() => readList(WISHLIST_KEY));
  const [message, setMessage] = useState("");

  useEffect(() => {
    setActiveImage(0); setQuantity(1); setVariants({}); setActiveTab("overview"); setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  const related = useMemo(() => product
    ? productData.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)
    : [], [product]);

  if (!product) return (
    <main className="pd-empty">
      <span className="pd-kicker">TESOR WORLD</span><h1>Product not found</h1>
      <p>This product is not available in the current catalogue.</p>
      <Link className="pd-dark-btn" to="/shop">Explore Collection</Link>
    </main>
  );

  const images = product.images?.length ? product.images : ["/images/placeholder-product.webp"];
  const wished = wishlist.some((item) => item.id === product.id);

  const toggleWishlist = () => {
    const next = wished
      ? wishlist.filter((item) => item.id !== product.id)
      : [...wishlist, { id: product.id, slug: product.slug, name: product.name, category: product.category, image: images[0] }];
    setWishlist(next);
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event("tesorWishlistUpdated"));
  };

  const addToCart = () => {
    const cart = readList(CART_KEY);
    const key = JSON.stringify(variants);
    const index = cart.findIndex((item) => item.id === product.id && JSON.stringify(item.variants || {}) === key);
    let next;
    if (index >= 0) {
      next = cart.map((item, i) => i === index ? { ...item, quantity: (item.quantity || 1) + quantity } : item);
    } else {
      next = [...cart, { id: product.id, slug: product.slug, name: product.name, category: product.category, image: images[0], price: product.price, quantity, variants }];
    }
    localStorage.setItem(CART_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event("tesorCartUpdated"));
    setMessage("Added to your shopping bag.");
  };

  const whatsapp = (request = "Product enquiry") => {
    const selected = Object.entries(variants).map(([k, v]) => `${k}: ${v}`).join(", ");
    const text = `Hello Tesor World, I would like to enquire about:\nProduct: ${product.name}\nSKU: ${product.sku}\n${selected ? `Options: ${selected}\n` : ""}Quantity: ${quantity}\nRequest: ${request}\n${window.location.href}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="pd-page">
      <nav className="pd-crumb"><Link to="/">Home</Link><FiChevronRight/><Link to="/shop">Shop</Link><FiChevronRight/><span>{product.category}</span><FiChevronRight/><b>{product.name}</b></nav>

      <section className="pd-layout">
        <div className="pd-gallery">
          <div className="pd-hero-image">
            <img src={images[activeImage]} alt={product.name} onError={(e) => { e.currentTarget.src = "/images/placeholder-product.webp"; }}/>
            <button className={`pd-heart ${wished ? "chosen" : ""}`} onClick={toggleWishlist} aria-label="Toggle wishlist"><FiHeart/></button>
            {images.length > 1 && <div className="pd-image-controls">
              <button onClick={() => setActiveImage((activeImage - 1 + images.length) % images.length)}>‹</button>
              <button onClick={() => setActiveImage((activeImage + 1) % images.length)}>›</button>
            </div>}
          </div>
          {images.length > 1 && <div className="pd-thumbs">{images.map((src, i) => <button className={i === activeImage ? "active" : ""} key={src + i} onClick={() => setActiveImage(i)}><img src={src} alt={`${product.name} ${i + 1}`}/></button>)}</div>}
        </div>

        <div className="pd-product-info">
          <span className="pd-kicker">{product.category} COLLECTION</span>
          <h1>{product.name}</h1>
          <p className="pd-intro">{product.shortDescription}</p>
          <div className="pd-meta"><span>SKU: {product.sku}</span><span><i/> {product.availability}</span></div>
          <div className="pd-price">{formatPrice(product.price)}</div>
          {product.oldPrice && <del className="pd-old-price">{formatPrice(product.oldPrice)}</del>}
          <p className="pd-price-hint">Final pricing and availability are confirmed by our team.</p>

          {Object.entries(product.variants || {}).map(([label, options]) => <div className="pd-variant" key={label}>
            <div><strong>{label}</strong><span>{variants[label] || "Select an option"}</span></div>
            <div className="pd-variant-options">{options.map((option) => <button key={option} className={variants[label] === option ? "selected" : ""} onClick={() => setVariants((prev) => ({ ...prev, [label]: option }))}>{option}</button>)}</div>
          </div>)}

          <div className="pd-actions">
            <div className="pd-qty"><button aria-label="Decrease quantity" onClick={() => setQuantity((q) => Math.max(1, q - 1))}><FiMinus/></button><span>{quantity}</span><button aria-label="Increase quantity" onClick={() => setQuantity((q) => Math.min(99, q + 1))}><FiPlus/></button></div>
            <button className="pd-add" onClick={addToCart}><FiShoppingBag/> Add to Cart</button>
          </div>
          {message && <p className="pd-success" role="status">{message}</p>}
          <button className="pd-whatsapp" onClick={() => whatsapp()}><FiMessageCircle/> Enquire on WhatsApp</button>
          <button className="pd-request" onClick={() => whatsapp("Request more product information")}>Request More Information <FiArrowRight/></button>
          <div className="pd-trust">
            <div><FiTruck/><span><b>Delivery support</b><small>Confirm delivery options with our team</small></span></div>
            <div><FiShield/><span><b>Product assistance</b><small>Help with specifications and selection</small></span></div>
          </div>
        </div>
      </section>

      <section className="pd-details">
        <div className="pd-heading"><span className="pd-kicker">KNOW YOUR PRODUCT</span><h2>Details that matter</h2></div>
        <div className="pd-tabs">
          <button className={activeTab === "overview" ? "active" : ""} onClick={() => setActiveTab("overview")}>Product Overview</button>
          <button className={activeTab === "specs" ? "active" : ""} onClick={() => setActiveTab("specs")}>Specifications</button>
          <button className={activeTab === "care" ? "active" : ""} onClick={() => setActiveTab("care")}>Care Instructions</button>
        </div>
        <div className="pd-tab-content">
          {activeTab === "overview" && <><h3>Product Overview</h3><p>{product.description}</p><ul>{product.features?.map((f) => <li key={f}>{f}</li>)}</ul></>}
          {activeTab === "specs" && <div className="pd-specs">{product.specifications?.map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}</div>}
          {activeTab === "care" && <><h3>Care Instructions</h3><p>{product.care}</p></>}
        </div>
      </section>

      <section className="pd-cta"><div><span className="pd-kicker">PERSONALISED ASSISTANCE</span><h2>Need help choosing the right piece?</h2><p>Connect with the Tesor World team for product details, options and availability.</p></div><button onClick={() => whatsapp("Personalised product assistance")}>Talk to Our Team <FiArrowRight/></button></section>

      {related.length > 0 && <section className="pd-related"><div className="pd-heading"><span className="pd-kicker">CONTINUE EXPLORING</span><h2>More from {product.category}</h2></div><div className="pd-related-grid">{related.map((item) => <Link to={`/product/${item.slug}`} key={item.id}><img src={item.images[0]} alt={item.name}/><span>{item.category}</span><h3>{item.name}</h3><p>{formatPrice(item.price)}</p></Link>)}</div></section>}
    </main>
  );
}
