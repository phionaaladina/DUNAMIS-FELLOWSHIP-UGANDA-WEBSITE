"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import "./Hero.css";

const slides = [
  { image: "/hero-bg.jpg" },
  { image: "/home1.JPG" },
  { image: "/home2.JPG" },
  { image: "/home3.JPG" },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero">
      {/* Slideshow Background */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`hero-slide ${index === current ? "active" : ""}`}
          style={{ backgroundImage: `url('${slide.image}')` }}
        />
      ))}

      <div className="hero-overlay"></div>

      <div className="hero-content">
        <p className="hero-label">Welcome to Dunamis Fellowship</p>

        <h1 className="hero-title">
          The Power <span className="hero-title-accent">of God</span>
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
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polygon points="5 3 19 12 5 21 5 3"></polygon>
            </svg>
            Watch Sermons
          </Link>
        </div>

        {/* Slide Indicators */}
        <div className="hero-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`hero-dot ${index === current ? "active" : ""}`}
              onClick={() => setCurrent(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
