"use client";

import { useState, useEffect } from "react";
import "./testimonies.css";
import { apiFetch, apiPost } from "@/lib/api";

interface Testimony {
  id: number;
  name: string;
  date: string;
  title: string;
  text: string;
  category: string;
}

const CATEGORY_COLORS: Record<string, string> = {
  Healing:      "#f18228",
  Provision:    "#f18228",
  Salvation:    "#f18228",
  Deliverance:  "#f18228",
  Breakthrough: "#f18228",
  Other:        "#f18228",
};

function fmtDate(d: string) {
  return new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

function truncate(text: string, len = 160) {
  return text.length > len ? text.slice(0, len).trimEnd() + "..." : text;
}

/* ── Share Modal ── */
function ShareTestimonyModal({ onClose }: { onClose: () => void }) {
  const [formData, setFormData] = useState({ name: "", title: "", text: "", category: "Other" });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await apiPost("/testimonies/submit/", { ...formData, date: new Date().toISOString().split("T")[0] });
      setSubmitted(true);
    } catch { alert("Failed to submit. Please try again."); }
    finally { setSubmitting(false); }
  };

  return (
    <div className="testimony-modal-overlay" onClick={onClose}>
      <div className="testimony-modal" onClick={(e) => e.stopPropagation()}>
        <button className="testimony-modal-close" onClick={onClose}>&times;</button>
        {submitted ? (
          <>
            <h3 className="testimony-modal-title">Thank You!</h3>
            <p className="testimony-modal-subtitle">Your testimony has been submitted and will be reviewed. God bless you!</p>
            <button className="testimony-modal-submit" onClick={onClose}>Close</button>
          </>
        ) : (
          <>
            <h3 className="testimony-modal-title">Share Your Testimony</h3>
            <p className="testimony-modal-subtitle">Your story could be the encouragement someone needs today.</p>
            <form onSubmit={handleSubmit} className="testimony-modal-form">
              {[
                { label: "Your Name", key: "name", type: "text", placeholder: "Your full name" },
                { label: "Testimony Title", key: "title", type: "text", placeholder: "e.g., Healed from Chronic Pain" },
              ].map(({ label, key, type, placeholder }) => (
                <div className="testimony-field" key={key}>
                  <label>{label}</label>
                  <input type={type} placeholder={placeholder} value={(formData as any)[key]}
                    onChange={(e) => setFormData({ ...formData, [key]: e.target.value })} required />
                </div>
              ))}
              <div className="testimony-field">
                <label>Category</label>
                <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })}>
                  {["Healing", "Provision", "Salvation", "Deliverance", "Breakthrough", "Other"].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="testimony-field">
                <label>Your Testimony</label>
                <textarea placeholder="Share what God has done in your life..." rows={6}
                  value={formData.text} onChange={(e) => setFormData({ ...formData, text: e.target.value })} required />
              </div>
              <button type="submit" className="testimony-modal-submit" disabled={submitting}>
                {submitting ? "Submitting..." : "Submit Testimony"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

/* ── Full testimony detail ── */
function TestimonyDetail({ t, all, onBack, onOpen }: {
  t: Testimony; all: Testimony[];
  onBack: () => void; onOpen: (t: Testimony) => void;
}) {
  const color = CATEGORY_COLORS[t.category] || CATEGORY_COLORS.Other;
  const recent = all.filter((x) => x.id !== t.id).slice(0, 3);

  return (
    <div className="tdetail-page">
      <div className="tdetail-container">
        <button className="tdetail-back" onClick={onBack}>← All Testimonies</button>

        <article className="tdetail-article">
          {/* Meta */}
          <div className="tdetail-meta-row">
            <div className="tdetail-avatar">{t.name.charAt(0).toUpperCase()}</div>
            <div>
              <span className="tdetail-author">{t.name}</span>
              <span className="tdetail-sep">·</span>
              <span className="tdetail-date">{fmtDate(t.date)}</span>
            </div>
          </div>

          <h1 className="tdetail-title">{t.title}</h1>
          <hr className="tdetail-divider" />

          <p className="tdetail-body">{t.text}</p>

          {/* Category tag */}
          <div className="tdetail-tag-row">
            <span className="tdetail-tag" style={{ color, borderColor: color }}>{t.category}</span>
          </div>
        </article>

        {/* Recent testimonies */}
        {recent.length > 0 && (
          <div className="tdetail-recent">
            <div className="tdetail-recent-header">
              <h3>More Testimonies</h3>
              <button className="tdetail-see-all" onClick={onBack}>See All</button>
            </div>
            <div className="tdetail-recent-grid">
              {recent.map((r) => {
                const c = CATEGORY_COLORS[r.category] || CATEGORY_COLORS.Other;
                return (
                  <button key={r.id} className="tdetail-recent-card" onClick={() => { onOpen(r); window.scrollTo(0,0); }}>
                    <span className="tdetail-recent-cat" style={{ color: c }}>{r.category}</span>
                    <h4 className="tdetail-recent-title">{r.title}</h4>
                    <p className="tdetail-recent-excerpt">{truncate(r.text, 100)}</p>
                    <span className="tdetail-recent-name">— {r.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Main page ── */
export default function TestimoniesPage() {
  const [testimonies, setTestimonies] = useState<Testimony[]>([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [selected, setSelected] = useState<Testimony | null>(null);
  const [showShareModal, setShowShareModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<Testimony[]>("/testimonies/")
      .then(setTestimonies).catch(console.error).finally(() => setLoading(false));
  }, []);

  const categories = ["All", ...Array.from(new Set(testimonies.map((t) => t.category)))];
  const filtered = activeFilter === "All" ? testimonies : testimonies.filter((t) => t.category === activeFilter);

  const open = (t: Testimony) => { setSelected(t); window.scrollTo(0, 0); };
  const back = () => { setSelected(null); window.scrollTo(0, 0); };

  if (selected) {
    return (
      <>
        {showShareModal && <ShareTestimonyModal onClose={() => setShowShareModal(false)} />}
        <TestimonyDetail t={selected} all={testimonies} onBack={back} onOpen={open} />
      </>
    );
  }

  return (
    <div className="testimonies-page">
      {showShareModal && <ShareTestimonyModal onClose={() => setShowShareModal(false)} />}

      {/* Hero */}
      <section className="testimonies-hero">
        <div className="testimonies-hero-overlay" />
        <div className="testimonies-hero-content">
          <h1 className="testimonies-title">Testimony Wall</h1>
          <p className="testimonies-subtitle">Powerful stories of God's faithfulness and life-changing power among us.</p>
          <button className="testimonies-share-btn" onClick={() => setShowShareModal(true)}>
            + Share Your Testimony
          </button>
        </div>
      </section>

      {/* Category tabs */}
      <div className="tlist-tabs-bar">
        <div className="testimonies-container">
          <div className="tlist-tabs">
            {categories.map((cat) => (
              <button key={cat}
                className={`tlist-tab ${activeFilter === cat ? "active" : ""}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Wix-style list */}
      <section className="tlist-section">
        <div className="tlist-container">
          {loading && <p className="tlist-empty">Loading testimonies...</p>}
          {!loading && filtered.length === 0 && <p className="tlist-empty">No testimonies in this category yet.</p>}

          <div className="tlist-feed">
            {filtered.map((t) => {
              const color = CATEGORY_COLORS[t.category] || CATEGORY_COLORS.Other;
              return (
                <button key={t.id} className="tlist-card" onClick={() => open(t)}>
                  <span className="tlist-cat" style={{ color }}>{t.category}</span>
                  <h2 className="tlist-title">{t.title}</h2>
                  <p className="tlist-excerpt">{truncate(t.text)}</p>
                  <div className="tlist-footer">
                    <div className="tlist-author-row">
                      <div className="tlist-avatar" style={{ background: color }}>{t.name.charAt(0)}</div>
                      <span className="tlist-name">{t.name}</span>
                      <span className="tlist-sep">·</span>
                      <span className="tlist-date">{fmtDate(t.date)}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <button className="testimonies-share-btn" onClick={() => setShowShareModal(true)}>
              + Share Your Testimony
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
