"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import "./WhoWeAre.css";

const pillars = [
  { num: "01", title: "Know the Word", desc: "We go deep — not just to inform minds, but to transform lives from the inside out." },
  { num: "02", title: "Walk in Power", desc: "Faith here is active. We believe God's power is for every believer, every day." },
  { num: "03", title: "Shaped for Impact", desc: "Character before platform. We raise people who carry weight in every room they enter." },
  { num: "04", title: "Celebrate Jesus", desc: "Everything we do points back to one name. He is the centre and the reason." },
];

export default function WhoWeAre() {
  return (
    <section className="wwa-section">
      <div className="wwa-inner">

        {/* Left — text */}
        <motion.div
          className="wwa-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <span className="wwa-eyebrow">Dunamis Fellowship · Arua, Uganda</span>

          <h2 className="wwa-heading">
            Raising Empowered <em>Disciples</em>
          </h2>

          <p className="wwa-intro">
            Birthed from a prophetic burden to awaken a generation to the
            supremacy of Christ — we exist to produce men and women who walk
            in spiritual intelligence, godly character, and kingdom dominion.
          </p>

          <ul className="wwa-pillars">
            {pillars.map((p, i) => (
              <motion.li
                key={p.num}
                className="wwa-pillar"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <span className="wwa-pillar-num">{p.num}</span>
                <div>
                  <strong className="wwa-pillar-title">{p.title}</strong>
                  <p className="wwa-pillar-desc">{p.desc}</p>
                </div>
              </motion.li>
            ))}
          </ul>

          <Link href="/about" className="wwa-cta">
            Our Story &amp; Vision
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </motion.div>

        {/* Right — image */}
        <motion.div
          className="wwa-visual"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="wwa-img-frame">
            <img src="/VisionBearer3.jpg" alt="Apostle Ngaka Brian — TheMAN" className="wwa-img" />
            <div className="wwa-img-overlay" />
            <div className="wwa-img-badge">
              <span className="wwa-badge-role">Vision Bearer</span>
              <p className="wwa-badge-name"><em>TheMAN</em> —<br />Apostle Ngaka Brian</p>
            </div>
          </div>
          <div className="wwa-img-accent" />
        </motion.div>

      </div>
    </section>
  );
}
