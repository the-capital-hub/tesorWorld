
import React from "react";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";

import "./LatestBlogs.css";

const blogPosts = [
  {
    id: 1,
    category: "HOME STYLING",
    title: "Simple Ways to Make Your Home Look Luxurious",
    description:
      "Easy and effective styling ideas to add elegance, comfort and a premium feel to your living spaces.",
    image: "/images/blogs/home-styling.png",
    link: "/blog/home-styling",
  },
  {
    id: 2,
    category: "DÉCOR TRENDS",
    title: "Top Interior Décor Trends for Modern Homes",
    description:
      "Discover colours, materials and design trends that can inspire beautiful and welcoming homes.",
    image: "/images/blogs/decor-trends.png",
    link: "/blog/decor-trends",
  },
  {
    id: 3,
    category: "SPACE IDEAS",
    title: "Create a Calm and Inviting Corner at Home",
    description:
      "Thoughtful ideas to design a cosy, stylish corner for relaxation, reading and mindful living.",
    image: "/images/blogs/cozy-corner.png",
    link: "/blog/cozy-corner",
  },
];

const LatestBlogs = () => {
  return (
    <section className="tw-blogs" id="latest-blogs">

      {/* Decorative background elements */}
      <div className="tw-blogs-decoration tw-blogs-decoration-left" />
      <div className="tw-blogs-decoration tw-blogs-decoration-right" />

      <div className="tw-blogs-container">

        {/* Section heading */}
        <div className="tw-blogs-heading">

          <div className="tw-blogs-brand">
            <span className="tw-blogs-brand-icon">✧</span>

            <div className="tw-blogs-brand-name">
              TESOR WORLD
            </div>

            <div className="tw-blogs-brand-lines">
              <span />
              <span />
            </div>
          </div>

          <div className="tw-blogs-label">
            LATEST BLOGS
          </div>

          <h2>
            Ideas & Inspiration for
            <span> Beautiful Living</span>
          </h2>

          <p>
            Explore styling ideas, décor trends and expert tips to create
            spaces that are elegant, comfortable and truly your own.
          </p>

          <div className="tw-blogs-ornament">
            <span />
            <i>◇</i>
            <span />
          </div>

        </div>

        {/* Blog cards */}
        <div className="tw-blogs-grid">

          {blogPosts.map((blog) => (
            <article className="tw-blog-card" key={blog.id}>

              {/* Image */}
              <a
                href={blog.link}
                className="tw-blog-image"
                aria-label={`Read ${blog.title}`}
              >
                <img
                  src={blog.image}
                  alt={blog.title}
                  loading="lazy"
                />

                <span className="tw-blog-category">
                  {blog.category}
                </span>
              </a>

              {/* Content */}
              <div className="tw-blog-content">

                <h3>
                  <a href={blog.link}>
                    {blog.title}
                  </a>
                </h3>

                <p>{blog.description}</p>

                <div className="tw-blog-bottom">

                  <a
                    href={blog.link}
                    className="tw-blog-read-more"
                  >
                    Read More
                    <FiArrowRight />
                  </a>

                  <span className="tw-blog-bottom-line" />

                </div>

              </div>

            </article>
          ))}

        </div>

        {/* Explore all blogs */}
        <div className="tw-blogs-footer">

          <a href="/blogs" className="tw-blogs-view-all">
            Explore All Blogs
            <FiArrowRight />
          </a>

        </div>

      </div>
    </section>
  );
};

export default LatestBlogs;
