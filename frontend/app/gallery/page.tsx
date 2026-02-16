"use client";

import { useState } from "react";
import Link from "next/link";
import "./gallery.css";

const galleryCollections = [
  {
    id: 1,
    name: "Fellowship Moments",
    date: "January 2026",
    category: "Fellowship",
    photos: ["/gallery1.jpeg", "/gallery2.jpeg", "/gallery3.jpeg"],
    coverImage: "/gallery1.jpeg",
  },
  {
    id: 2,
    name: "Worship & Prayer Night",
    date: "December 2025",
    category: "Worship",
    photos: ["/home1.JPG", "/home2.JPG"],
    coverImage: "/home1.JPG",
  },
  {
    id: 3,
    name: "Sunday Service Highlights",
    date: "November 2025",
    category: "Fellowship",
    photos: ["/home3.JPG", "/gallery1.jpeg", "/gallery2.jpeg"],
    coverImage: "/home3.JPG",
  },
  {
    id: 4,
    name: "Community Outreach",
    date: "October 2025",
    category: "Outreach",
    photos: ["/gallery3.jpeg", "/home1.JPG"],
    coverImage: "/gallery3.jpeg",
  },
  {
    id: 5,
    name: "Youth Conference 2025",
    date: "September 2025",
    category: "Conference",
    photos: ["/home2.JPG", "/gallery1.jpeg", "/gallery3.jpeg"],
    coverImage: "/home2.JPG",
  },
  {
    id: 6,
    name: "Leadership & Mentorship",
    date: "August 2025",
    category: "Events",
    photos: ["/home3.JPG", "/gallery2.jpeg"],
    coverImage: "/home3.JPG",
  },
];

const categories = ["All", "Fellowship", "Worship", "Outreach", "Conference", "Events"];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImages, setLightboxImages] = useState<string[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filteredCollections =
    activeFilter === "All"
      ? galleryCollections
      : galleryCollections.filter((c) => c.category === activeFilter);

  const openLightbox = (photos: string[], index: number) => {
    setLightboxImages(photos);
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="gallery-page">
      {/* Lightbox */}
      {lightboxOpen && (
        <div className="lightbox" onClick={() => setLightboxOpen(false)}>
          <button
            className="lightbox-close"
            onClick={() => setLightboxOpen(false)}
          >
            &times;
          </button>
          <button
            className="lightbox-prev"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(
                (lightboxIndex - 1 + lightboxImages.length) %
                  lightboxImages.length
              );
            }}
          >
            &lsaquo;
          </button>
          <img
            src={lightboxImages[lightboxIndex]}
            alt="Gallery"
            className="lightbox-image"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="lightbox-next"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(
                (lightboxIndex + 1) % lightboxImages.length
              );
            }}
          >
            &rsaquo;
          </button>
          <div className="lightbox-counter">
            {lightboxIndex + 1} / {lightboxImages.length}
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="gallery-hero">
        <div className="gallery-hero-overlay"></div>
        <div className="gallery-hero-content">
          <p className="gallery-label">CAPTURED MOMENTS</p>
          <h1 className="gallery-title">
            Photo <span className="gallery-title-accent">Gallery</span>
          </h1>
          <p className="gallery-subtitle">
            Relive the powerful moments from our gatherings, events, and
            fellowship. Every picture tells a story of God&apos;s faithfulness.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="gallery-filters">
        <div className="gallery-container">
          <div className="gallery-filter-tabs">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`gallery-filter-btn ${activeFilter === cat ? "active" : ""}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Collections */}
      <section className="gallery-section">
        <div className="gallery-container">
          <div className="gallery-collections">
            {filteredCollections.map((collection) => (
              <div key={collection.id} className="gallery-collection">
                <div className="collection-header">
                  <div>
                    <h3 className="collection-name">{collection.name}</h3>
                    <p className="collection-date">
                      {collection.date} &bull; {collection.photos.length} photos
                    </p>
                  </div>
                  <span className="collection-category">
                    {collection.category}
                  </span>
                </div>
                <div className="collection-grid">
                  {collection.photos.map((photo, idx) => (
                    <div
                      key={idx}
                      className="collection-photo"
                      onClick={() => openLightbox(collection.photos, idx)}
                    >
                      <img
                        src={photo}
                        alt={`${collection.name} - Photo ${idx + 1}`}
                      />
                      <div className="collection-photo-overlay">
                        <svg
                          width="28"
                          height="28"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {filteredCollections.length === 0 && (
            <div className="gallery-empty">
              <p>No photos found for this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="gallery-cta">
        <div className="gallery-container">
          <h2 className="gallery-cta-title">Be Part Of Our Story</h2>
          <p className="gallery-cta-text">
            Join us every Sunday and experience the joy, worship, and fellowship
            captured in these moments.
          </p>
          <div className="gallery-cta-buttons">
            <Link href="/events" className="gallery-cta-btn primary">
              View Upcoming Events
            </Link>
            <Link href="/contact" className="gallery-cta-btn secondary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
