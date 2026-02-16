"use client";

import { useState } from "react";
import Link from "next/link";
import "./testimonies.css";

const testimonies = [
  {
    id: 1,
    name: "Sarah Mukisa",
    date: "December 15, 2024",
    title: "Healed from Chronic Pain",
    text: "For three years, I suffered from chronic back pain that doctors couldn't explain. After the prayer night in November, I felt the Lord's healing touch. Today, I'm completely pain-free and serving in the worship team. God is faithful!",
    category: "Healing",
    photo: "/gallery1.jpeg",
  },
  {
    id: 2,
    name: "David Okello",
    date: "December 10, 2024",
    title: "Financial Breakthrough",
    text: "After months of unemployment, I joined the fellowship's prayer group. Within two weeks, I received three job offers. God provided beyond what I could imagine. Now I'm employed and giving back to support others in need.",
    category: "Provision",
    photo: "/gallery2.jpeg",
  },
  {
    id: 3,
    name: "Grace Atim",
    date: "December 5, 2024",
    title: "Restored Family",
    text: "My marriage was on the brink of divorce. The fellowship surrounded us with prayer and counseling. Today, my husband and I are stronger than ever, leading a couples' ministry together. God restores what seems broken!",
    category: "Restoration",
    photo: "/gallery3.jpeg",
  },
  {
    id: 4,
    name: "Emmanuel Opio",
    date: "November 28, 2024",
    title: "Delivered from Addiction",
    text: "I struggled with alcohol addiction for 8 years. Through the youth conference and consistent fellowship, God delivered me completely. I haven't touched alcohol in 6 months and I'm now mentoring other young people.",
    category: "Deliverance",
    photo: null,
  },
  {
    id: 5,
    name: "Joy Akello",
    date: "November 20, 2024",
    title: "Academic Excellence",
    text: "I was failing my university courses and about to drop out. The fellowship prayed with me and encouraged me. Last semester, I graduated with first-class honors! God turned my failure into success.",
    category: "Breakthrough",
    photo: null,
  },
  {
    id: 6,
    name: "Peter Odongo",
    date: "November 15, 2024",
    title: "Found My Purpose",
    text: "I was living without direction, jumping from one thing to another. During the leadership retreat, God revealed my calling to youth ministry. I'm now leading a vibrant youth group and seeing young lives transformed!",
    category: "Calling",
    photo: null,
  },
];

function ShareTestimonyModal({ onClose }: { onClose: () => void }) {
  const [formData, setFormData] = useState({
    name: "",
    testimony: "",
    title: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(
      `Thank you ${formData.name}! Your testimony has been submitted and will be reviewed. God bless you!`
    );
    onClose();
  };

  return (
    <div className="testimony-modal-overlay" onClick={onClose}>
      <div className="testimony-modal" onClick={(e) => e.stopPropagation()}>
        <button className="testimony-modal-close" onClick={onClose}>
          &times;
        </button>
        <h3 className="testimony-modal-title">Share Your Testimony</h3>
        <p className="testimony-modal-subtitle">
          Your story could be the encouragement someone needs today.
        </p>
        <form onSubmit={handleSubmit} className="testimony-modal-form">
          <div className="testimony-field">
            <label htmlFor="testimony-name">Your Name</label>
            <input
              type="text"
              id="testimony-name"
              placeholder="Your full name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
            />
          </div>
          <div className="testimony-field">
            <label htmlFor="testimony-title">Testimony Title</label>
            <input
              type="text"
              id="testimony-title"
              placeholder="e.g., Healed from Chronic Pain"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              required
            />
          </div>
          <div className="testimony-field">
            <label htmlFor="testimony-text">Your Testimony</label>
            <textarea
              id="testimony-text"
              placeholder="Share what God has done in your life..."
              rows={6}
              value={formData.testimony}
              onChange={(e) =>
                setFormData({ ...formData, testimony: e.target.value })
              }
              required
            />
          </div>
          <button type="submit" className="testimony-modal-submit">
            Submit Testimony
          </button>
        </form>
      </div>
    </div>
  );
}

export default function TestimoniesPage() {
  const [showShareModal, setShowShareModal] = useState(false);

  return (
    <div className="testimonies-page">
      {showShareModal && (
        <ShareTestimonyModal onClose={() => setShowShareModal(false)} />
      )}

      {/* Hero Section */}
      <section className="testimonies-hero">
        <div className="testimonies-hero-overlay"></div>
        <div className="testimonies-hero-content">
          <p className="testimonies-label">GOD IS FAITHFUL</p>
          <h1 className="testimonies-title">
            Testimony{" "}
            <span className="testimonies-title-accent">Wall</span>
          </h1>
          <p className="testimonies-subtitle">
            Life-changing testimonies from our fellowship. What God has done for
            others, He can do for you.
          </p>
          <button
            className="testimonies-share-btn"
            onClick={() => setShowShareModal(true)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Share Your Testimony
          </button>
        </div>
      </section>

      {/* Testimonies Grid */}
      <section className="testimonies-section">
        <div className="testimonies-container">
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
                      {t.photo ? (
                        <img src={t.photo} alt={t.name} />
                      ) : (
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                          <circle cx="12" cy="7" r="4" />
                        </svg>
                      )}
                    </div>
                    <div className="testimony-user-info">
                      <h3 className="testimony-name">{t.name}</h3>
                      <p className="testimony-date">{t.date}</p>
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

      {/* CTA Section */}
      <section className="testimonies-cta">
        <div className="testimonies-container">
          <h2 className="testimonies-cta-title">Your Story Matters</h2>
          <p className="testimonies-cta-text">
            Has God done something amazing in your life? Share your testimony and
            inspire others in their faith journey.
          </p>
          <button
            className="testimonies-cta-btn"
            onClick={() => setShowShareModal(true)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            Share Your Testimony
          </button>
        </div>
      </section>
    </div>
  );
}
