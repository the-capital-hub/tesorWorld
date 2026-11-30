
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
  FiHeart,
  FiMessageCircle,
} from "react-icons/fi";

import "./FeaturedProducts.css";

const WHATSAPP_NUMBER = "919886048525";

const products = [
  {
    id: 1,
    name: "Brass Ganesha Idol",
    description:
      "An elegant brass Ganesha idol that brings traditional charm to your home.",
    image: "/images/featured/brass-ganesha-idol.png",
    badge: "Featured",
    category: "Brass Collection",
    link: "/product/brass-ganesha-idol",
  },
  {
    id: 2,
    name: "Luxury Accent Armchair",
    description:
      "A beautifully designed accent chair for sophisticated living spaces.",
    image: "/images/featured/luxury-accent-armchair.png",
    badge: "New Arrival",
    category: "Furniture & Sofas",
    link: "/product/luxury-accent-armchair",
  },
  {
    id: 3,
    name: "Brass Urli Bowl",
    description:
      "A traditional decorative brass bowl for elegant home styling.",
    image: "/images/featured/brass-urli-bowl.png",
    badge: "Popular",
    category: "Brass Collection",
    link: "/product/brass-urli-bowl",
  },
  {
    id: 4,
    name: "Wooden Home Mandir",
    description:
      "A beautifully detailed wooden temple for your sacred home space.",
    image: "/images/featured/wooden-home-mandir.png",
    badge: "Premium",
    category: "Home Mandirs",
    link: "/product/wooden-home-mandir",
  },
  {
    id: 5,
    name: "Decorative Wall Art",
    description:
      "Artistic wall décor that adds character and elegance to interiors.",
    image: "/images/featured/decorative-wall-art.png",
    badge: "Featured",
    category: "Wall Décor",
    link: "/product/decorative-wall-art",
  },
  {
    id: 6,
    name: "Premium Table Lamp",
    description:
      "A decorative lighting accent for warm and inviting spaces.",
    image: "/images/featured/premium-table-lamp.png",
    badge: "New Arrival",
    category: "Home Décor",
    link: "/product/premium-table-lamp",
  },
  {
    id: 7,
    name: "Brass Decorative Vase",
    description:
      "A refined brass accent piece for shelves, consoles and tables.",
    image: "/images/featured/brass-decorative-vase.png",
    badge: "Popular",
    category: "Brass Collection",
    link: "/product/brass-decorative-vase",
  },
  {
    id: 8,
    name: "Luxury Coffee Table",
    description:
      "A statement coffee table designed for elegant living rooms.",
    image: "/images/featured/luxury-coffee-table.png",
    badge: "Premium",
    category: "Furniture & Sofas",
    link: "/product/luxury-coffee-table",
  },
];

const FeaturedProducts = () => {
  const viewportRef = useRef(null);
  const autoPlayRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(4);
  const [favorites, setFavorites] = useState([]);

  const maxIndex = Math.max(0, products.length - visibleCount);

  // Responsive visible product count
  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth <= 600) {
        setVisibleCount(2);
      } else if (window.innerWidth <= 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(4);
      }
    };

    updateVisibleCount();

    window.addEventListener("resize", updateVisibleCount);

    return () => {
      window.removeEventListener("resize", updateVisibleCount);
    };
  }, []);

  // Calculate the exact scroll position of a product card
  const scrollToIndex = useCallback((index) => {
    const viewport = viewportRef.current;

    if (!viewport) return;

    const track = viewport.querySelector(".tw-products-track");
    const card = track?.children[index];

    if (!card) return;

    viewport.scrollTo({
      left: card.offsetLeft - track.offsetLeft,
      behavior: "smooth",
    });

    setActiveIndex(index);
  }, []);

  const nextSlide = useCallback(() => {
    setActiveIndex((current) => {
      const next = current >= maxIndex ? 0 : current + 1;

      requestAnimationFrame(() => {
        scrollToIndex(next);
      });

      return next;
    });
  }, [maxIndex, scrollToIndex]);

  const prevSlide = useCallback(() => {
    setActiveIndex((current) => {
      const previous = current <= 0 ? maxIndex : current - 1;

      requestAnimationFrame(() => {
        scrollToIndex(previous);
      });

      return previous;
    });
  }, [maxIndex, scrollToIndex]);

  // Reset carousel position when responsive layout changes
  useEffect(() => {
    setActiveIndex(0);

    requestAnimationFrame(() => {
      scrollToIndex(0);
    });
  }, [visibleCount, scrollToIndex]);

  // Automatic carousel
  useEffect(() => {
    autoPlayRef.current = setInterval(() => {
      setActiveIndex((current) => {
        const next = current >= maxIndex ? 0 : current + 1;

        requestAnimationFrame(() => {
          scrollToIndex(next);
        });

        return next;
      });
    }, 5000);

    return () => {
      clearInterval(autoPlayRef.current);
    };
  }, [maxIndex, scrollToIndex]);

  // Favourite toggle
  const toggleFavorite = (id) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  // WhatsApp enquiry
  const enquireOnWhatsApp = (product) => {
    const message = `Hello Tesor World, I am interested in ${product.name}. Please share the price, available sizes, variants and product details.`;

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  // Pause autoplay when user interacts with the carousel
  const pauseAutoPlay = () => {
    clearInterval(autoPlayRef.current);
  };

  const resumeAutoPlay = () => {
    clearInterval(autoPlayRef.current);

    autoPlayRef.current = setInterval(() => {
      nextSlide();
    }, 5000);
  };

  return (
    <section className="tw-featured" id="featured-products">

      <div className="tw-featured-container">

        {/* Section heading */}
        <div className="tw-featured-heading">

          <span className="tw-featured-eyebrow">
            <i />
            FEATURED PRODUCTS
            <i />
          </span>

          <h2>
            Discover Our Featured
            <span> Collection</span>
          </h2>

          <p>
            Explore our handpicked selection of home décor and
            furnishing products. Each piece is selected to bring
            beauty, comfort and functionality into your everyday living.
          </p>

          <div className="tw-featured-ornament">
            <span />
            <i>✧</i>
            <span />
          </div>

        </div>

        {/* Product carousel */}
        <div
          className="tw-products-wrapper"
          onMouseEnter={pauseAutoPlay}
          onMouseLeave={resumeAutoPlay}
          onTouchStart={pauseAutoPlay}
          onTouchEnd={resumeAutoPlay}
        >

          <button
            type="button"
            className="tw-products-arrow tw-products-prev"
            onClick={prevSlide}
            aria-label="Previous products"
          >
            <FiChevronLeft />
          </button>

          <div className="tw-products-viewport" ref={viewportRef}>

            <div className="tw-products-track">

              {products.map((product) => (
                <article className="tw-product-card" key={product.id}>

                  {/* Product image */}
                  <div className="tw-product-image">

                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />

                    <span className="tw-product-badge">
                      {product.badge}
                    </span>

                    <button
                      type="button"
                      className={`tw-product-favorite ${
                        favorites.includes(product.id) ? "selected" : ""
                      }`}
                      onClick={() => toggleFavorite(product.id)}
                      aria-label={`Toggle ${product.name} favourite`}
                      aria-pressed={favorites.includes(product.id)}
                    >
                      <FiHeart />
                    </button>

                    <span className="tw-product-image-category">
                      {product.category}
                    </span>

                  </div>

                  {/* Product details */}
                  <div className="tw-product-info">

                    <h3>{product.name}</h3>

                    <p className="tw-product-description">
                      {product.description}
                    </p>

                    <div className="tw-product-variant">
                      <span>Sizes & Variants</span>
                      <span>Available on enquiry</span>
                    </div>

                    <div className="tw-product-price-row">
                      <strong>Price on enquiry</strong>

                      <span className="tw-product-stock">
                        <i />
                        Enquire Now
                      </span>
                    </div>

                    {/* Product actions */}
                    <div className="tw-product-actions">

                      <a
                        href={product.link}
                        className="tw-product-details-btn"
                      >
                        View Details
                        <FiArrowUpRight />
                      </a>

                      <button
                        type="button"
                        className="tw-product-whatsapp-btn"
                        onClick={() => enquireOnWhatsApp(product)}
                      >
                        <FiMessageCircle />
                        Enquire
                      </button>

                    </div>

                  </div>

                </article>
              ))}

            </div>

          </div>

          <button
            type="button"
            className="tw-products-arrow tw-products-next"
            onClick={nextSlide}
            aria-label="Next products"
          >
            <FiChevronRight />
          </button>

        </div>

        {/* Pagination */}
        <div className="tw-products-pagination">

          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              type="button"
              key={index}
              onClick={() => scrollToIndex(index)}
              className={activeIndex === index ? "active" : ""}
              aria-label={`Show products starting at position ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
            />
          ))}

        </div>

        {/* View all products */}
        <div className="tw-featured-footer">

          <a href="/shop" className="tw-view-all-btn">
            View All Products
            <FiArrowRight />
          </a>

        </div>

      </div>

    </section>
  );
};

export default FeaturedProducts;
