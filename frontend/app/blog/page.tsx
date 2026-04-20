"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import "./blog.css";
import { apiFetch, apiPost } from "@/lib/api";

interface BlogPost {
  id: number;
  title: string;
  category: string;
  excerpt: string;
  author: string;
  date: string;
  read_time: string;
  image: string;
  is_featured: boolean;
  is_downloadable: boolean;
  pdf_url: string;
}

const CATEGORIES = ["All", "Devotionals", "Bible Study Guides", "Articles"];

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [subEmail, setSubEmail] = useState("");
  const [subMsg, setSubMsg] = useState("");

  useEffect(() => {
    apiFetch<BlogPost[]>("/blog/").then(setPosts).catch(console.error);
  }, []);

  const filteredPosts = activeCategory === "All" ? posts : posts.filter((p) => p.category === activeCategory);
  const featuredPost = posts.find((p) => p.is_featured);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await apiPost<{ message: string }>("/subscribe/", { email: subEmail });
      setSubMsg(res.message);
      setSubEmail("");
    } catch (err: any) {
      setSubMsg("Something went wrong. Please try again.");
    }
  };

  const fmtDate = (d: string) =>
    new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  return (
    <div className="blog-page">
      {/* Hero Section */}
      <section className="blog-hero">
        <div className="blog-hero-overlay"></div>
        <div className="blog-hero-content">
          <h1 className="blog-title">
            Grow In The Word
          </h1>
          <p className="blog-subtitle">Spiritual resources and devotionals to deepen your walk with God.</p>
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
                    {featuredPost.read_time}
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
              {CATEGORIES.map((cat) => (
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
                    <span>{fmtDate(post.date)}</span>
                  </div>
                  <div className="blog-card-actions">
                    <button className="blog-card-read">Read More</button>
                    {post.is_downloadable && (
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
            <form className="subscribe-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Enter your email address"
                className="subscribe-input"
                value={subEmail}
                onChange={(e) => setSubEmail(e.target.value)}
                required
              />
              <button type="submit" className="subscribe-btn">Subscribe</button>
            </form>
            {subMsg && <p style={{ marginTop: '1rem', color: 'var(--accent)' }}>{subMsg}</p>}
          </div>
        </div>
      </section>
    </div>
  );
}
