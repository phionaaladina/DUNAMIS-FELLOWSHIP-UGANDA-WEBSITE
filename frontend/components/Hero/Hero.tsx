"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      {/* Background */}
      <div
        className="hero-slide active"
        style={{ backgroundImage: `url('/home3.JPG')`, backgroundPosition: "center center" }}
      />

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