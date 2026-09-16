"use client";

import { useState, useEffect } from "react";
import "./blog.css";
import { apiFetch, apiPost, API_BASE } from "@/lib/api";
import { trackEvent } from "@/lib/analytics";

interface BlogPost {
  id: number;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  read_time: string;
  image: string;
  is_featured: boolean;
  is_downloadable: boolean;
  pdf_url: string;
  price: string;
  purchase_url: string;
  image_file_url: string | null;
}

const CATEGORIES = ["Devotionals", "Bible Study Guides", "Articles", "Books"];

function truncate(text: string, max: number) {
  if (!text) return "";
  return text.length <= max ? text : text.slice(0, max).trimEnd() + "…";
}

function fmtShort(d: string) {
  return new Date(d).toLocaleDateString("en-US", { weekday: "short", year: "numeric", month: "short", day: "numeric" });
}
function fmtLong(d: string) {
  return new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

const DEFAULT_IMG = "/blog-bg.jpg";

function resolveImg(post: Pick<BlogPost, "image" | "image_file_url">) {
  const img = post.image_file_url || post.image;
  if (!img) return DEFAULT_IMG;
  return img.startsWith("http") ? img : `${API_BASE.replace("/api", "")}${img}`;
}

/* ── Detail view ── */
function DevotionalDetail({ post, onBack }: { post: BlogPost; onBack: () => void }) {
  return (
    <div className="blog-detail-page">
      <div className="blog-detail-container">
        <button className="blog-detail-back" onClick={onBack}>← Back to Blog</button>

        <article className="devotional-detail">
          <h1 className="devotional-detail-title">{post.title}</h1>
          <p className="devotional-detail-date">{fmtShort(post.date)}</p>
          <hr className="devotional-detail-divider" />
          <div
            className="devotional-detail-content"
            dangerouslySetInnerHTML={{ __html: post.content || `<p>${post.excerpt}</p>` }}
          />
          <p className="devotional-detail-author">- {post.author}</p>
        </article>
      </div>
    </div>
  );
}

function ArticleDetail({ post, onBack }: { post: BlogPost; onBack: () => void }) {
  const img = resolveImg(post);
  return (
    <div className="blog-detail-page">
      <div className="blog-detail-container">
        <button className="blog-detail-back" onClick={onBack}>← Back to Blog</button>
        <article className="blog-detail-article">
          <img src={img || DEFAULT_IMG} alt={post.title} className="blog-detail-img"
            onError={(e) => { (e.target as HTMLImageElement).src = DEFAULT_IMG; }} />
          <div className="blog-detail-meta-top">
            <span className="blog-detail-category">{post.category}</span>
            <span className="blog-detail-date">{fmtShort(post.date)}</span>
            {post.read_time && <span className="blog-detail-readtime">{post.read_time}</span>}
          </div>
          <h1 className="blog-detail-title">{post.title}</h1>
          <p className="blog-detail-author">By {post.author}</p>
          <hr className="devotional-detail-divider" />
          <div
            className="blog-detail-content"
            dangerouslySetInnerHTML={{ __html: post.content || `<p>${post.excerpt}</p>` }}
          />
          {post.is_downloadable && post.pdf_url && (
            <a
              href={post.pdf_url}
              target="_blank"
              rel="noopener noreferrer"
              className="blog-detail-download"
              onClick={() => trackEvent("file_download", {
                file_name: post.title,
                file_type: "pdf",
                file_url: post.pdf_url,
              })}
            >
              Download PDF
            </a>
          )}
        </article>
      </div>
    </div>
  );
}

/* ── Main page ── */
export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [activeCategory, setActiveCategory] = useState("Devotionals");
  const [selected, setSelected] = useState<BlogPost | null>(null);
  const [subEmail, setSubEmail] = useState("");
  const [subMsg, setSubMsg] = useState("");

  useEffect(() => {
    apiFetch<BlogPost[]>("/blog/").then(setPosts).catch(console.error);
  }, []);

  const filteredPosts = posts.filter((p) => p.category === activeCategory);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await apiPost<{ message: string }>("/subscribe/", { email: subEmail });
      setSubMsg(res.message);
      setSubEmail("");
    } catch {
      setSubMsg("Something went wrong. Please try again.");
    }
  };

  /* Show detail view */
  if (selected) {
    const onBack = () => { setSelected(null); window.scrollTo(0, 0); };
    return selected.category === "Devotionals"
      ? <DevotionalDetail post={selected} onBack={onBack} />
      : <ArticleDetail post={selected} onBack={onBack} />;
  }

  return (
    <div className="blog-page">
      {/* Hero */}
      <section className="blog-hero">
        <div className="blog-hero-overlay" />
        <div className="blog-hero-content">
          <h1 className="blog-title">Grow In The Word</h1>
          <p className="blog-subtitle">Spiritual resources and devotionals to deepen your walk with God.</p>
        </div>
      </section>

      <section className="blog-posts">
        <div className="blog-container">
          {/* Filters */}
          <div className="blog-filters">
            <div className="blog-filter-tabs">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  className={`blog-filter-tab ${activeCategory === cat ? "active" : ""}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Devotionals — Wix-style feed */}
          {activeCategory === "Devotionals" ? (
            <div className="dlist-feed">
              {filteredPosts.map((post) => (
                <button
                  key={post.id}
                  className="dlist-card"
                  onClick={() => { setSelected(post); window.scrollTo(0, 0); }}
                >
                  <span className="dlist-cat">{post.category}</span>
                  <h2 className="dlist-title">{post.title}</h2>
                  <p className="dlist-excerpt">{truncate(post.excerpt, 180)}</p>
                  <div className="dlist-meta">
                    <span className="dlist-author">{post.author}</span>
                    <span className="dlist-dot">·</span>
                    <span className="dlist-date">{fmtLong(post.date)}</span>
                    {post.read_time && <><span className="dlist-dot">·</span><span className="dlist-readtime">{post.read_time}</span></>}
                  </div>
                </button>
              ))}
              {filteredPosts.length === 0 && <p className="blog-empty">No devotionals yet.</p>}
            </div>
          ) : activeCategory === "Books" ? (
            /* Card grid for Books — purchase links out, not read on-site */
            <div className="blog-grid">
              {filteredPosts.map((post) => {
                const img = resolveImg(post);
                return (
                  <div key={post.id} className="blog-card" style={{ cursor: 'default' }}>
                    <div className="blog-card-image">
                      <img
                        src={img}
                        alt={post.title}
                        onError={(e) => { (e.target as HTMLImageElement).src = DEFAULT_IMG; }}
                      />
                      <span className="blog-card-category">Book</span>
                    </div>
                    <div className="blog-card-content">
                      <h3 className="blog-card-title">{post.title}</h3>
                      <p className="blog-card-excerpt">{post.excerpt}</p>
                      <div className="blog-card-meta" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: 'none', paddingBottom: 0 }}>
                        {post.price && <span style={{ fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--navy)' }}>{post.price}</span>}
                        {post.purchase_url ? (
                          <a
                            href={post.purchase_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="blog-card-read"
                            style={{ textDecoration: 'none', textAlign: 'center', flex: 'none', padding: '0.5rem 1.25rem' }}
                          >
                            Purchase
                          </a>
                        ) : (
                          <span style={{ fontSize: '0.85rem', color: '#888' }}>Coming soon</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
              {filteredPosts.length === 0 && <p className="blog-empty">No books available yet.</p>}
            </div>
          ) : (
            /* Card grid for other categories */
            <div className="blog-grid">
              {filteredPosts.map((post) => {
                const img = resolveImg(post);
                return (
                  <button key={post.id} className="blog-card" onClick={() => { setSelected(post); window.scrollTo(0, 0); }}>
                    <div className="blog-card-image">
                      <img
                        src={img}
                        alt={post.title}
                        onError={(e) => { (e.target as HTMLImageElement).src = DEFAULT_IMG; }}
                      />
                      <span className="blog-card-category">{post.category}</span>
                    </div>
                    <div className="blog-card-content">
                      <p className="blog-card-meta-top">{fmtLong(post.date)}{post.read_time ? ` · ${post.read_time}` : ""}</p>
                      <h3 className="blog-card-title">{post.title}</h3>
                      <p className="blog-card-excerpt">{post.excerpt}</p>
                      <p className="blog-card-meta">{post.author}</p>
                    </div>
                  </button>
                );
              })}
              {filteredPosts.length === 0 && <p className="blog-empty">No posts in this category yet.</p>}
            </div>
          )}
        </div>
      </section>

      {/* Subscribe */}
      <section className="blog-subscribe">
        <div className="blog-container">
          <div className="subscribe-card">
            <div className="subscribe-content">
              <h2 className="subscribe-title">Never Miss A Devotional</h2>
              <p className="subscribe-text">Get weekly devotionals and Bible study guides delivered to your inbox. Stay rooted in the Word.</p>
            </div>
            <form className="subscribe-form" onSubmit={handleSubscribe}>
              <input type="email" placeholder="Enter your email address" className="subscribe-input" value={subEmail} onChange={(e) => setSubEmail(e.target.value)} required />
              <button type="submit" className="subscribe-btn">Subscribe</button>
            </form>
            {subMsg && <p style={{ marginTop: "1rem", color: "var(--accent)" }}>{subMsg}</p>}
          </div>
        </div>
      </section>
    </div>
  );
}
