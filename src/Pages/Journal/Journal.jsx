
import React, { useMemo, useState } from "react";
import {
  FiArrowRight,
  FiHome,
  FiBox,
  FiSun,
  FiHeart,
  FiChevronRight,
  FiInstagram,
  FiMail,
  FiSearch,
  FiX,
} from "react-icons/fi";
import "./Journal.css";

const categories = [
  { name: "All Stories", icon: <FiSearch /> },
  { name: "Interior Design", icon: <FiHome /> },
  { name: "Home Décor", icon: <FiBox /> },
  { name: "Lifestyle", icon: <FiSun /> },
  { name: "Vastu & Wellbeing", icon: <FiHeart /> },
];

const articles = [
  {
    id: 1,
    category: "Home Décor",
    title: "Statement Décor Pieces That Elevate Any Space",
    description:
      "Curated accents add character, warmth and timeless appeal to your home.",
    image: "/images/journal/latest/decor-details.webp",
    readTime: "4 min read",
    content:
      "A thoughtfully styled home is built through meaningful details. Decorative objects, statement vases, beautiful table accents and carefully selected textures can bring personality into a room. Start with a few pieces that complement your existing palette, then layer materials and finishes to create a balanced look.",
  },
  {
    id: 2,
    category: "Lifestyle",
    title: "Creating a Calming Bedroom Retreat",
    description:
      "Simple design ideas and styling tips for a restful and luxurious bedroom.",
    image: "/images/journal/latest/bedroom-retreat.webp",
    readTime: "6 min read",
    content:
      "A peaceful bedroom begins with a thoughtful atmosphere. Choose soothing colours, layered bedding, soft lighting and natural textures. Keep surfaces uncluttered and select furniture that supports both comfort and function. Small changes can make your bedroom feel more personal and restorative.",
  },
  {
    id: 3,
    category: "Vastu & Wellbeing",
    title: "Vastu Tips for a Harmonious Home",
    description:
      "Bring balance, positivity and a sense of calm into your living spaces.",
    image: "/images/journal/latest/vastu-home.webp",
    readTime: "5 min read",
    content:
      "Many homeowners use Vastu inspired ideas while planning their spaces. A bright, organised and well ventilated home can feel more welcoming. Consider natural light, practical furniture placement and a calm entrance. Treat these ideas as design inspiration and adapt them to your home and preferences.",
  },
  {
    id: 4,
    category: "Interior Design",
    title: "The Beauty of Timeless Indian Interiors",
    description:
      "Discover how traditional craftsmanship can complement contemporary spaces.",
    image: "/images/journal/latest/decor-details.webp",
    readTime: "7 min read",
    content:
      "Indian interiors bring together craftsmanship, materials and stories. Handcrafted details can sit beautifully alongside clean modern furniture. Balance is the key: choose a few heritage inspired pieces and let them stand out against a calm, contemporary setting.",
  },
  {
    id: 5,
    category: "Home Décor",
    title: "The Art of Layered Lighting",
    description:
      "Create inviting rooms with a thoughtful mix of ambient and accent lighting.",
    image: "/images/journal/popular/layered-lighting.webp",
    readTime: "5 min read",
    content:
      "Lighting changes how a room feels. Combine general lighting with focused task lights and softer accent lighting. Table lamps, wall lights and decorative pendants can add warmth and create different moods throughout the day.",
  },
  {
    id: 6,
    category: "Lifestyle",
    title: "Indoor Plants That Bring Life to Your Space",
    description:
      "Bring natural texture and a refreshing touch to your interiors.",
    image: "/images/journal/popular/indoor-plants.webp",
    readTime: "4 min read",
    content:
      "Indoor plants add colour, texture and a connection to nature. Choose plants that suit the natural light in your room and your maintenance routine. Beautiful planters can also become decorative elements that complement your furniture and finishes.",
  },
];

const popularArticles = [
  {
    title: "10 Timeless Décor Ideas for Modern Homes",
    readTime: "4 min read",
    image: "/images/journal/popular/timeless-decor.webp",
    articleId: 1,
  },
  {
    title: "The Art of Layered Lighting",
    readTime: "5 min read",
    image: "/images/journal/popular/layered-lighting.webp",
    articleId: 5,
  },
  {
    title: "Indoor Plants That Bring Life to Your Space",
    readTime: "4 min read",
    image: "/images/journal/popular/indoor-plants.webp",
    articleId: 6,
  },
];

const instagramImages = [
  "/images/journal/instagram/insta-1.webp",
  "/images/journal/instagram/insta-2.webp",
  "/images/journal/instagram/insta-3.webp",
  "/images/journal/instagram/insta-4.webp",
  "/images/journal/instagram/insta-5.webp",
  "/images/journal/instagram/insta-6.webp",
];

const Journal = () => {
  const [activeCategory, setActiveCategory] = useState("All Stories");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [email, setEmail] = useState("");
  const [newsletterMessage, setNewsletterMessage] = useState("");

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const categoryMatch =
        activeCategory === "All Stories" ||
        article.category === activeCategory;

      const searchMatch =
        article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.description.toLowerCase().includes(searchTerm.toLowerCase());

      return categoryMatch && searchMatch;
    });
  }, [activeCategory, searchTerm]);

  const openArticle = (article) => {
    setSelectedArticle(article);
    document.body.style.overflow = "hidden";
  };

  const closeArticle = () => {
    setSelectedArticle(null);
    document.body.style.overflow = "";
  };

  const handleNewsletter = (event) => {
    event.preventDefault();

    if (!email.trim()) {
      setNewsletterMessage("Please enter your email address.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setNewsletterMessage("Please enter a valid email address.");
      return;
    }

    setNewsletterMessage(
      "Thank you! Newsletter subscription will be activated once email integration is connected."
    );
    setEmail("");
  };

  const featuredArticle = {
    id: 7,
    category: "Interior Design",
    title:
      "The Modern Indian Home: A Perfect Blend of Tradition and Contemporary Design",
    description:
      "Discover how to create a home that honours Indian heritage while embracing modern aesthetics and everyday comfort.",
    image: "/images/journal/featured-story.webp",
    readTime: "5 min read",
    content:
      "The modern Indian home is a thoughtful meeting of tradition and contemporary design. Natural materials, handcrafted accents, warm wood and carefully chosen colours can bring character to a clean modern layout. Keep the foundation simple and allow meaningful pieces to tell your story.",
  };

  const handleCategory = (category) => {
    setActiveCategory(category);
    document.getElementById("journal-latest")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <main className="tw-journal-page">

      {/* HERO */}
      <section className="tw-journal-hero">
        <div className="tw-journal-hero-content">
          <span className="tw-journal-eyebrow">
            <i />
            THE TESOR JOURNAL
            <i />
          </span>

          <h1>
            Stories, Spaces &
            <br />
            Inspired Living
          </h1>

          <p>
            Ideas, insights and inspiration for beautiful
            homes and meaningful spaces.
          </p>
        </div>
      </section>

      {/* CATEGORY NAVIGATION */}
      <section className="tw-journal-categories">
        {categories.slice(1).map((category) => (
          <button
            type="button"
            key={category.name}
            onClick={() => handleCategory(category.name)}
            className={
              activeCategory === category.name ? "active" : ""
            }
          >
            <span className="tw-journal-category-icon">
              {category.icon}
            </span>
            <span>{category.name}</span>
          </button>
        ))}
      </section>

      {/* FEATURED STORY */}
      <section className="tw-journal-featured">
        <div className="tw-journal-featured-image">
          <img
            src={featuredArticle.image}
            alt={featuredArticle.title}
          />
          <span className="tw-journal-featured-badge">
            FEATURED STORY
          </span>
        </div>

        <div className="tw-journal-featured-content">
          <div className="tw-journal-meta">
            <span>{featuredArticle.category}</span>
            <i />
            <span>{featuredArticle.readTime}</span>
          </div>

          <h2>{featuredArticle.title}</h2>

          <p>{featuredArticle.description}</p>

          <button
            type="button"
            className="tw-journal-read-btn"
            onClick={() => openArticle(featuredArticle)}
          >
            Read Full Story
            <FiArrowRight />
          </button>
        </div>
      </section>

      {/* LATEST STORIES */}
      <section className="tw-journal-latest" id="journal-latest">
        <div className="tw-journal-main-column">
          <div className="tw-journal-heading-row">
            <h2>
              <i />
              Latest Stories
            </h2>

            <button
              type="button"
              onClick={() => {
                setActiveCategory("All Stories");
                setSearchTerm("");
              }}
            >
              View All Articles
              <FiArrowRight />
            </button>
          </div>

          <div className="tw-journal-toolbar">
            <div className="tw-journal-filter-list">
              {categories.map((category) => (
                <button
                  type="button"
                  key={category.name}
                  className={
                    activeCategory === category.name ? "active" : ""
                  }
                  onClick={() => setActiveCategory(category.name)}
                >
                  {category.name}
                </button>
              ))}
            </div>

            <div className="tw-journal-search">
              <FiSearch />
              <input
                type="search"
                placeholder="Search stories..."
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(event.target.value)
                }
                aria-label="Search journal articles"
              />
            </div>
          </div>

          <div className="tw-journal-article-grid">
            {filteredArticles.length > 0 ? (
              filteredArticles.map((article) => (
                <article
                  className="tw-journal-article-card"
                  key={article.id}
                >
                  <button
                    type="button"
                    className="tw-journal-card-image"
                    onClick={() => openArticle(article)}
                    aria-label={`Read ${article.title}`}
                  >
                    <img src={article.image} alt={article.title} />
                  </button>

                  <div className="tw-journal-meta">
                    <span>{article.category}</span>
                    <i />
                    <span>{article.readTime}</span>
                  </div>

                  <h3>{article.title}</h3>
                  <p>{article.description}</p>

                  <button
                    type="button"
                    className="tw-journal-text-link"
                    onClick={() => openArticle(article)}
                  >
                    Read More
                    <FiArrowRight />
                  </button>
                </article>
              ))
            ) : (
              <div className="tw-journal-empty">
                <FiSearch />
                <h3>No stories found</h3>
                <p>Try another category or search term.</p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory("All Stories");
                    setSearchTerm("");
                  }}
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>

        {/* POPULAR ARTICLES */}
        <aside className="tw-journal-popular">
          <h2>
            <i />
            Popular Articles
          </h2>

          {popularArticles.map((item) => {
            const article = articles.find(
              (entry) => entry.id === item.articleId
            );

            return (
              <button
                type="button"
                className="tw-journal-popular-item"
                key={item.title}
                onClick={() => openArticle(article)}
              >
                <img src={item.image} alt={item.title} />

                <span>
                  <strong>{item.title}</strong>
                  <small>{item.readTime}</small>
                </span>

                <FiChevronRight className="tw-journal-popular-arrow" />
              </button>
            );
          })}
        </aside>
      </section>

      {/* NEWSLETTER */}
      <section className="tw-journal-newsletter">
        <div className="tw-journal-newsletter-content">
          <span className="tw-journal-eyebrow">
            THE TESOR EDIT
          </span>
          <h2>Stay Inspired</h2>
          <p>
            Get the latest stories, design ideas and exclusive
            updates from TESOR WORLD, straight to your inbox.
          </p>
        </div>

        <form
          className="tw-journal-newsletter-form"
          onSubmit={handleNewsletter}
        >
          <div className="tw-journal-email-field">
            <FiMail />
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setNewsletterMessage("");
              }}
              aria-label="Email address"
            />
          </div>

          <button type="submit">
            Subscribe
            <FiArrowRight />
          </button>

          {newsletterMessage && (
            <p className="tw-journal-newsletter-message" role="status">
              {newsletterMessage}
            </p>
          )}
        </form>
      </section>

      {/* INSTAGRAM */}
      <section className="tw-journal-instagram">
        <div className="tw-journal-section-title">
          <i />
          <h2>Instagram Inspiration</h2>
          <i />
        </div>

        <p>
          A glimpse of beautiful spaces, styled with TESOR WORLD
        </p>

        <div className="tw-journal-instagram-grid">
          {instagramImages.map((image, index) => (
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="tw-journal-instagram-item"
              key={image}
              aria-label={`View TESOR inspiration image ${index + 1}`}
            >
              <img src={image} alt="TESOR WORLD home décor inspiration" />
              <span>
                <FiInstagram />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* ARTICLE MODAL */}
      {selectedArticle && (
        <div
          className="tw-journal-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeArticle();
            }
          }}
        >
          <article
            className="tw-journal-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tw-journal-modal-title"
          >
            <button
              type="button"
              className="tw-journal-modal-close"
              onClick={closeArticle}
              aria-label="Close article"
            >
              <FiX />
            </button>

            <img
              src={selectedArticle.image}
              alt={selectedArticle.title}
            />

            <div className="tw-journal-modal-content">
              <div className="tw-journal-meta">
                <span>{selectedArticle.category}</span>
                <i />
                <span>{selectedArticle.readTime}</span>
              </div>

              <h2 id="tw-journal-modal-title">
                {selectedArticle.title}
              </h2>

              <p className="tw-journal-modal-intro">
                {selectedArticle.description}
              </p>

              <p>{selectedArticle.content}</p>

              <button
                type="button"
                className="tw-journal-read-btn"
                onClick={closeArticle}
              >
                Back to Journal
                <FiArrowRight />
              </button>
            </div>
          </article>
        </div>
      )}
    </main>
  );
};

export default Journal;
