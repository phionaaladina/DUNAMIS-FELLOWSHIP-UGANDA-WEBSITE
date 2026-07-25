"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import "./WhatWeDo.css";

const activities = [
  { title: "Weekly Fellowship", detail: "Every Tuesday · 5:00 PM – 8:30 PM · Arua City" },
  { title: "Conferences & Retreats", detail: "The Gathering — intensive teaching, impartation & spiritual renewal" },
  { title: "Prayer Nights", detail: "Intercession, spiritual warfare & seeking God's face together" },
  { title: "Missions & Outreach", detail: "Evangelism, campus ministry & community welfare across the region" },
  { title: "Mentorship & Discipleship", detail: "Intentional formation — raising men & women who lead with truth" },
  { title: "Amazing Grace Nur & Primary School", detail: "Arua City — our fellowship home and a place of partnership in raising the next generation" },
];

export default function WhatWeDo() {
  return (
    <section className="wwd-section">
      <div className="wwd-inner">

        {/* Top row */}
        <div className="wwd-top">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="wwd-eyebrow">
              <span className="wwd-dot" />
              What We Do
            </span>
            <h2 className="wwd-heading">How we live the mandate</h2>
          </motion.div>

          <motion.p
            className="wwd-intro"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            viewport={{ once: true }}
          >
            From the weekly gathering to the nations — every activity is
            intentional, Spirit-led, and anchored in the Word.
          </motion.p>
        </div>

        {/* Activity rows */}
        <div className="wwd-rows">
          {activities.map((a, i) => (
            <motion.div
              key={i}
              className="wwd-row"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              viewport={{ once: true }}
            >
              <span className="wwd-row-num">0{i + 1}</span>
              <p className="wwd-row-title">{a.title}</p>
              <p className="wwd-row-detail">{a.detail}</p>
            </motion.div>
          ))}
        </div>

        {/* Footer link */}
        <motion.div
          className="wwd-footer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Link href="/ministries" className="wwd-cta">
            Explore Our Ministries
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
