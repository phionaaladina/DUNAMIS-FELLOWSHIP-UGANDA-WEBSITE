"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import "./BeliefSection.css";

const beliefs = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
    title: "The Word of God",
    desc: "The Bible is the inspired, authoritative Word of God — the unshakeable foundation for all truth, life, and decision-making in this fellowship.",
    href: "/about#beliefs",
    cta: "What We Stand On",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
        <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
        <line x1="6" y1="1" x2="6" y2="4" />
        <line x1="10" y1="1" x2="10" y2="4" />
        <line x1="14" y1="1" x2="14" y2="4" />
      </svg>
    ),
    title: "The Full Gospel",
    desc: "We are grounded in the completed work of Jesus Christ — His death, burial, resurrection and ascension. Salvation is fully secured for all who believe.",
    href: "/about#beliefs",
    cta: "Our Statement of Faith",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "The Body of Christ",
    desc: "The Church is not a building — it is a people. Called to make disciples, reflect His glory, and carry the presence of God into every sphere of life.",
    href: "/about#beliefs",
    cta: "Join the Community",
  },
];

export default function BeliefSection() {
  return (
    <section className="belief-section">
      <div className="belief-inner">

        {/* Header */}
        <motion.div
          className="belief-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="belief-eyebrow">
            <span className="belief-dot" />
            What We Believe
          </span>
          <h2 className="belief-heading">Grounded in the Full Gospel</h2>
        </motion.div>

        {/* Cards */}
        <div className="belief-cards">
          {beliefs.map((b, i) => (
            <motion.div
              key={b.title}
              className="belief-card"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              viewport={{ once: true }}
            >
              <div className="belief-card-icon">{b.icon}</div>
              <h3 className="belief-card-title">{b.title}</h3>
              <p className="belief-card-desc">{b.desc}</p>
              <Link href={b.href} className="belief-card-cta">
                {b.cta}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
