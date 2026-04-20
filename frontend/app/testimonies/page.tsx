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
  avatar: string;
  photo: string;
}

function ShareTestimonyModal({ onClose }: { onClose: () => void }) {
  const [formData, setFormData] = useState({ name: "", title: "", text: "", category: "Other" });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await apiPost("/testimonies/submit/", {
        name: formData.name,
        title: formData.title,
        text: formData.text,
        category: formData.category,
        date: new Date().toISOString().split("T")[0],
      });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      alert("Failed to submit. Please try again.");
    } finally {
      setSubmitting(false);
    }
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
              <div className="testimony-field">
                <label>Your Name</label>
                <input type="text" placeholder="Your full name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
              </div>
              <div className="testimony-field">
                <label>Testimony Title</label>
                <input type="text" placeholder="e.g., Healed from Chronic Pain" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
              </div>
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
                <textarea placeholder="Share what God has done in your life..." rows={6} value={formData.text} onChange={(e) => setFormData({ ...formData, text: e.target.value })} required />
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

export default function TestimoniesPage() {
  const [testimonies, setTestimonies] = useState<Testimony[]>([]);
  const [showShareModal, setShowShareModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<Testimony[]>("/testimonies/").then(setTestimonies).catch(console.error).finally(() => setLoading(false));
  }, []);

  const fmtDate = (d: string) =>
    new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  return (
    <div className="testimonies-page">
      {showShareModal && <ShareTestimonyModal onClose={() => setShowShareModal(false)} />}

      <section className="testimonies-hero">
        <div className="testimonies-hero-overlay"></div>
        <div className="testimonies-hero-content">
          <h1 className="testimonies-title">Testimony Wall</h1>
          <p className="testimonies-subtitle">Powerful stories of God&apos;s faithfulness and life-changing power among us.</p>
          <button className="testimonies-share-btn" onClick={() => setShowShareModal(true)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Share Your Testimony
          </button>
        </div>
      </section>

      <section className="testimonies-section">
        <div className="testimonies-container">
          {loading && <p style={{ textAlign: 'center', padding: '3rem' }}>Loading testimonies...</p>}
          <div className="testimonies-grid">
            {testimonies.map((t) => (
              <div key={t.id} className="testimony-card">
                {t.photo && (
                  <div className="testimony-photo">
                    <img src={t.photo} alt={t.name} />
                  </div>
                )}
                <div className="testimony-card-body">
                  <div className="testimony-header">
                    <div className="testimony-avatar">
                      {t.avatar || t.photo ? (
                        <img src={t.avatar || t.photo} alt={t.name} />
                      ) : (
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                        </svg>
                      )}
                    </div>
                    <div className="testimony-user-info">
                      <h3 className="testimony-name">{t.name}</h3>
                      <p className="testimony-date">{fmtDate(t.date)}</p>
                    </div>
                  </div>
                  <div className="testimony-content">
                    <h4 className="testimony-title">{t.title}</h4>
                    <p className="testimony-text">{t.text}</p>
                  </div>
                  <div className="testimony-footer">
                    <span className="testimony-category">{t.category}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonies-cta">
        <div className="testimonies-container">
          <h2 className="testimonies-cta-title">Your Story Matters</h2>
          <p className="testimonies-cta-text">Has God done something amazing in your life? Share your testimony and inspire others in their faith journey.</p>
          <button className="testimonies-cta-btn" onClick={() => setShowShareModal(true)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            Share Your Testimony
          </button>
        </div>
      </section>
    </div>
  );
}
