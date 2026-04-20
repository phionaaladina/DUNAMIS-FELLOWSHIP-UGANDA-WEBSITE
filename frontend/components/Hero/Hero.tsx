"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import "./Hero.css";

const slides = [
  { image: "/home1.JPG",         position: "center center" },
  { image: "/vb.jpg",   position: "right top" },
  { image: "/eagle1.jpeg",          position: "center center" },
  { image: "/eagle2.jpeg",          position: "center center" },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const slideThemes: Record<number, string> = {
    1: 'hero--vision',
  };

  return (
    <section className={`hero ${slideThemes[current] ?? ''}`}>
      {/* Slideshow Background */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`hero-slide ${index === current ? "active" : ""}`}
          style={{ backgroundImage: `url('${slide.image}')`, backgroundPosition: slide.position }}
        />
      ))}

      <div className="hero-overlay" />

      <div className="hero-content">
        <p className="hero-label">
          Dunamis Fellowship Arua – Uganda
        </p>

        <h1 className="hero-title">
          Walking in the Power <span className="title-highlight">of God</span>
        </h1>

        <p className="hero-description">
          A spirit-filled, word-driven ministry raising empowered disciples who
          walk in God&apos;s power and reflect the glory of Jesus Christ across
          the nations.
        </p>

        <div className="hero-cta">
          <Link href="/about" className="hero-btn hero-btn-primary">
            Discover Our Vision
          </Link>
          <Link href="/sermons" className="hero-btn hero-btn-secondary">
            <svg
              className="play-icon"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            Watch Sermons
          </Link>
        </div>

      </div>
    </section>
  );
}