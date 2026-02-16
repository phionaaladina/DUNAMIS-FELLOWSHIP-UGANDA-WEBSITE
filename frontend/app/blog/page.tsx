"use client";

import { useState } from "react";
import Link from "next/link";
import "./blog.css";

const categories = [
  "All",
  "Devotionals",
  "Bible Study Guides",
  "Articles",
];

const posts = [
  {
    id: 1,
    title: "The Reality of Righteousness",
    category: "Devotionals",
    excerpt:
      "Understanding your position in Christ is the foundation for living a victorious life. You are not trying to become righteous, you are righteous in Him.",
    author: "TheMAN Ngaka Brian"
    ,
    date: "February 10, 2026",
    readTime: "5 min read",
    image: "/home1.JPG",
    featured: true,
  },
  {
    id: 2,
    title: "Walking in the Spirit – Week 1 Study Guide",
    category: "Bible Study Guides",
    excerpt:
      "A practical guide for personal and group study on what it means to be led by the Spirit daily. Includes reflection questions and prayer points.",
    author: "TheMAN Ngaka Brian",
    date: "February 3, 2026",
    readTime: "12 min read",
    image: "/home2.JPG",
    downloadable: true,
  },
  {
    id: 3,
    title: "Identity Before Activity",
    category: "Devotionals",
    excerpt:
      "Before God calls you to do, He first establishes who you are. Your identity in Christ is the anchor for every assignment you will ever carry.",
    author: "TheMAN Ngaka Brian",
    date: "January 27, 2026",
    readTime: "4 min read",
    image: "/home3.JPG",
  },
  {
    id: 4,
    title: "The Grace That Teaches",
    category: "Articles",
    excerpt:
      "Grace is not a license to live carelessly, it is God's empowerment to live godly. Titus 2:11-12 unveils the instructing nature of grace.",
    author: "TheMAN Ngaka Brian",
    date: "January 20, 2026",
    readTime: "6 min read",
    image: "/home1.JPG",
  },
  {
    id: 5,
    title: "Faith & Finances – Week 2 Study Guide",
    category: "Bible Study Guides",
    excerpt:
      "What does the Bible teach about stewardship, prosperity, and financial wisdom? A week-long study with daily readings and family discussion topics.",
    author: "TheMAN Ngaka Brian",
    date: "January 13, 2026",
    readTime: "10 min read",
    image: "/home2.JPG",
    downloadable: true,
  },
  {
    id: 6,
    title: "Purpose and Pressure",
    category: "Devotionals",
    excerpt:
      "Every calling comes with pressure, but pressure does not destroy purpose, it reveals it. Learn to embrace the process of becoming.",
    author: "TheMAN Ngaka Brian",
    date: "January 6, 2026",
    readTime: "5 min read",
    image: "/home3.JPG",
  },
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPosts =
    activeCategory === "All"
      ? posts
      : posts.filter((post) => post.category === activeCategory);

  const featuredPost = posts.find((p) => p.featured);

  return (
    <div className="blog-page">
      {/* Hero Section */}
      <section className="blog-hero">
        <div className="blog-hero-overlay"></div>
        <div className="blog-hero-content">
          <p className="blog-label">DEVOTIONALS &amp; RESOURCES</p>
          <h1 className="blog-title">
            Grow In The Word
          </h1>
          <p className="blog-subtitle">
            Weekly devotionals, Bible study guides, and articles to deepen your
            walk with God and equip you for daily living.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="blog-featured">
          <div className="blog-container">
            <div className="featured-card">
              <div className="featured-image">
                <img src={featuredPost.image} alt={featuredPost.title} />
                <span className="featured-badge">Featured</span>
              </div>
              <div className="featured-content">
                <span className="featured-category">
                  {featuredPost.category}
                </span>
                <h2 className="featured-title">{featuredPost.title}</h2>
                <p className="featured-excerpt">{featuredPost.excerpt}</p>
                <div className="featured-meta">
                  <span className="featured-author">{featuredPost.author}</span>
                  <span className="featured-separator">|</span>
                  <span className="featured-date">{featuredPost.date}</span>
                  <span className="featured-separator">|</span>
                  <span className="featured-readtime">
                    {featuredPost.readTime}
                  </span>
                </div>
                <button className="featured-read-btn">Read Devotional</button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Posts Grid */}
      <section className="blog-posts">
        <div className="blog-container">
          {/* Filters */}
          <div className="blog-filters">
            <div className="blog-filter-tabs">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`blog-filter-tab ${
                    activeCategory === cat ? "active" : ""
                  }`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          <div className="blog-grid">
            {filteredPosts.map((post) => (
              <article key={post.id} className="blog-card">
                <div className="blog-card-image">
                  <img src={post.image} alt={post.title} />
                  <span className="blog-card-category">{post.category}</span>
                </div>
                <div className="blog-card-content">
                  <h3 className="blog-card-title">{post.title}</h3>
                  <p className="blog-card-excerpt">{post.excerpt}</p>
                  <div className="blog-card-meta">
                    <span>{post.author}</span>
                    <span>{post.date}</span>
                  </div>
                  <div className="blog-card-actions">
                    <button className="blog-card-read">Read More</button>
                    {post.downloadable && (
                      <button className="blog-card-download">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                          <polyline points="7 10 12 15 17 10" />
                          <line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                        Download PDF
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Load More */}
          <div className="blog-load-more">
            <button className="blog-load-more-btn">Load More Posts</button>
          </div>
        </div>
      </section>

      {/* Subscribe CTA */}
      <section className="blog-subscribe">
        <div className="blog-container">
          <div className="subscribe-card">
            <div className="subscribe-content">
              <h2 className="subscribe-title">
                Never Miss A Devotional
              </h2>
              <p className="subscribe-text">
                Get weekly devotionals and Bible study guides delivered to your
                inbox. Stay rooted in the Word.
              </p>
            </div>
            <form className="subscribe-form" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email address"
                className="subscribe-input"
                required
              />
              <button type="submit" className="subscribe-btn">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
