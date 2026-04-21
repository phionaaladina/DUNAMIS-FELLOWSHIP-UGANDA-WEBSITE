"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import "./Hero.css";

const slides = [
  { image: "/home1.JPG",         position: "center center" },
  { image: "/VisionBearer31.png",   position: "90% center" },
  { image: "/eagle1.jpeg",          position: "center center" },
  { image: "/eagle2.jpeg",          position: "center center" },
  { image: "/vb41.png",            position: "125% center" },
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
    4: 'hero--vision',
  };

  return (
    <section className={`hero ${slideThemes[current] ?? ''}`}>
      {/* Slideshow Background */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`hero-slide ${index === current ? "active" : ""} ${index === 1 || index === 4 ? "hero--vision" : ""}`}
          style={{ backgroundImage: `url('${slide.image}')`, backgroundPosition: slide.position }}
        >
          {index === 4 && <div className="hero-slide-edge-fade" />}
        </div>
      ))}

      <div className="hero-overlay" />

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* <motion.p
          className="hero-label"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Dunamis Fellowship Arua – Uganda
        </motion.p> */}

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Walking in the Power <span className="title-highlight">of God</span>
        </motion.h1>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          A spirit-filled, word-driven ministry raising empowered disciples who
          walk in God&apos;s power and reflect the glory of Jesus Christ across
          the nations.
        </motion.p>

        <motion.div
          className="hero-cta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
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
        </motion.div>

      </motion.div>
    </section>
  );
}