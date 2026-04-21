"use client";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { apiFetch, API_BASE } from "@/lib/api";
import "./gallery.css";

interface Photo {
  id: number;
  image: string;
  caption: string;
}

interface Collection {
  id: number;
  name: string;
  date: string;
  category: string;
  photos: Photo[];
  cover_image: string;
}

const categories = ["All", "Fellowship", "Events", "The Gathering", "Outreaches", "Worship and Prayer"];

function CollectionCard({
  collection,
  colIdx,
  getImgUrl,
  onOpen,
}: {
  collection: Collection;
  colIdx: number;
  getImgUrl: (path: string | null | undefined) => string;
  onOpen: (photos: Photo[], index: number) => void;
}) {
  const slides = collection.photos.length
    ? collection.photos
    : collection.cover_image
    ? [{ id: -1, image: collection.cover_image, caption: "" }]
    : [];

  const [idx, setIdx] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (slides.length <= 1) return;
    timer.current = setInterval(() => setIdx((i) => (i + 1) % slides.length), 2800);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [slides.length]);

  return (
    <motion.div
      className="gallery-card-creative"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -15, scale: 1.02, transition: { type: "spring", stiffness: 300, damping: 20 } }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.6, delay: colIdx * 0.1 }}
      viewport={{ once: true }}
    >
      <div className="gallery-card-media" onClick={() => onOpen(collection.photos, idx)}>
        {slides.map((photo, i) => (
          <img
            key={photo.id}
            src={getImgUrl(photo.image)}
            alt={photo.caption || collection.name}
            className={`gallery-card-img gallery-card-slide ${i === idx ? "active" : ""}`}
          />
        ))}

        <div className="gallery-card-overlay">
          <span className="gallery-photo-count">{collection.photos.length} photos</span>
          <div className="gallery-card-label">
            <span className="gallery-card-cat">{collection.category}</span>
            <h3 className="gallery-card-name">{collection.name}</h3>
          </div>
        </div>

        {slides.length > 1 && (
          <div className="gallery-slide-dots">
            {slides.map((_, i) => (
              <span key={i} className={`gallery-slide-dot ${i === idx ? "active" : ""}`} />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [collections, setCollections] = useState<Collection[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImages, setLightboxImages] = useState<Photo[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  useEffect(() => {
    apiFetch<Collection[]>("/gallery/")
      .then(setCollections)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filteredCollections =
    activeFilter === "All"
      ? collections
      : collections.filter((c) => c.category === activeFilter);

  const openLightbox = (photos: Photo[], index: number) => {
    setLightboxImages(photos);
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const MEDIA_BASE = API_BASE.replace("/api", "");

  const getImgUrl = (path: string | null | undefined) => {
    if (!path) return "";
    if (path.startsWith("http")) return path;
    return `${MEDIA_BASE}${path}`;
  };

  const getCollectionCover = (collection: Collection) => {
    if (collection.cover_image) return getImgUrl(collection.cover_image);
    if (collection.photos?.length) return getImgUrl(collection.photos[0].image);
    return "";
  };

  return (
    <div className="gallery-page">
      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div 
            className="lightbox" 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
          >
            <button className="lightbox-close" onClick={() => setLightboxOpen(false)}>&times;</button>
            <button
              className="lightbox-prev"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length);
              }}
            >
              &lsaquo;
            </button>
            
            <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
              <motion.img
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                src={getImgUrl(lightboxImages[lightboxIndex]?.image)}
                alt={lightboxImages[lightboxIndex].caption}
                className="lightbox-image"
              />
              <motion.div 
                key={`cap-${lightboxIndex}`}
                className="lightbox-caption"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                {lightboxImages[lightboxIndex].caption}
              </motion.div>
            </div>

            <button
              className="lightbox-next"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex + 1) % lightboxImages.length);
              }}
            >
              &rsaquo;
            </button>
            
            <div className="lightbox-counter">
              {lightboxIndex + 1} / {lightboxImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="gallery-hero">
        <div className="gallery-hero-overlay"></div>
        <motion.div 
          className="gallery-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="gallery-title">Memories of Grace</h1>
          <p className="gallery-subtitle">A visual journey through worship, word, and divine encounters.</p>
        </motion.div>
      </section>

      {/* Modern Filter System */}
      <section className="gallery-filters-sticky">
        <div className="gallery-container">
          <div className="gallery-filter-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`gallery-filter-pill ${activeFilter === cat ? "active" : ""}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Masonry Style Collection List */}
      <section className="gallery-main">
        <div className="gallery-container">
          {loading ? (
            <div className="loading-spinner" style={{ textAlign: 'center', padding: '5rem', fontSize: '1.5rem', color: '#64748b' }}>
              Gathering memories...
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              <div className="gallery-grid-masonry">
                {filteredCollections.map((collection, colIdx) => (
                  <CollectionCard
                    key={collection.id}
                    collection={collection}
                    colIdx={colIdx}
                    getImgUrl={getImgUrl}
                    onOpen={openLightbox}
                  />
                ))}
              </div>
            </AnimatePresence>
          )}

          {!loading && filteredCollections.length === 0 && (
            <motion.div 
              className="gallery-empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="empty-icon">📸</div>
              <p>Still capturing moments in this category...</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Creative Footer CTA */}
      <section className="gallery-footer-cta">
        <div className="gallery-cta-inner">
          <motion.div 
            className="cta-glass-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>Be Part of the Story</h2>
            <p>Our ministry is defined by lives touched and transformed by the Spirit.</p>
            <div className="cta-action-row">
              <Link href="/events" className="cta-link-creative">Upcoming Fellowships</Link>
              <Link href="/contact" className="cta-link-subtle">Connect With Us</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
