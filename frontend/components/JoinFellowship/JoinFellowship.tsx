"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import "./JoinFellowship.css";

export default function JoinFellowship() {
  return (
    <section className="join-section">
      <div className="join-inner">

        <motion.div
          className="join-text-block"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <span className="join-eyebrow">
            <span className="join-dot" />
            You Are Welcome Here
          </span>
          <h2 className="join-heading">
            Come as You Are.<br />
            <em>Leave Transformed.</em>
          </h2>
          <p className="join-body">
            Whether you are seeking God for the first time or looking for a
            community to grow deeper in faith — there is a place for you at
            Dunamis Fellowship Arua. No performance required.
          </p>

          <div className="join-actions">
            <Link href="/contact" className="join-btn-primary">
              Connect With Us
            </Link>
            <Link href="/about" className="join-btn-secondary">
              Our Story
            </Link>
          </div>
        </motion.div>

        <div className="join-info-block">
          {[
            {
              el: "div",
              content: (
                <>
                  <span className="join-info-label">When</span>
                  <p className="join-info-value">Every Tuesday</p>
                  <p className="join-info-sub">5:00 PM – 8:30 PM</p>
                </>
              ),
              extra: "",
            },
            {
              el: "div",
              content: (
                <>
                  <span className="join-info-label">Where</span>
                  <p className="join-info-value">Amazing Grace School</p>
                  <p className="join-info-sub">Opposite UNITE – Muni Campus, Arua City</p>
                </>
              ),
              extra: "",
            },
          ].map((card, i) => (
            <motion.div
              key={i}
              className="join-info-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              viewport={{ once: true }}
            >
              {card.content}
            </motion.div>
          ))}

          <motion.a
            href="https://youtube.com/@themanngakabrian-c8j?si=RS8614-WN8pzTJik"
            target="_blank"
            rel="noopener noreferrer"
            className="join-info-card join-info-card--youtube"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <span className="join-info-label">Watch Online</span>
            <div className="join-youtube-row">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" className="join-yt-icon">
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8z"/>
                <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/>
              </svg>
              <p className="join-info-value">Dunamis on YouTube</p>
            </div>
            <p className="join-info-sub">Recorded fellowship messages &amp; teachings</p>
          </motion.a>
        </div>

      </div>
    </section>
  );
}
