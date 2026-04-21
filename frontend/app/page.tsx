"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Hero from "@/components/Hero/Hero";
import WhoWeAre from "@/components/WhoWeAre/WhoWeAre";
import BeliefSection from "@/components/BeliefSecton/BeliefSection";
import WhatWeDo from "@/components/WhatWeDo/WhatWeDo";
import JoinFellowship from "@/components/JoinFellowship/JoinFellowship";
import UpcomingEvents from "@/components/UpcomingEvents/UpcomingEvents";
import { apiFetch, API_BASE } from "@/lib/api";
import "./home.css";

interface Sermon {
  id: number;
  title: string;
  speaker: string;
  date: string;
  image: string;
  media_url: string;
  type: "video" | "audio";
}

interface SermonSeries {
  id: number;
  title: string;
  sermons: Sermon[];
}

function SermonCard({ img, title, featured }: { img: string; title: string; featured?: boolean }) {
  const resolvedImg = img?.startsWith("http") ? img : img ? `${API_BASE.replace("/api", "")}${img}` : null;

  return (
    <Link href="/sermons" className={featured ? "home-sermon-featured-card" : "home-sermon-stack-card"}>
      {resolvedImg ? (
        <img src={resolvedImg} alt={title} className={featured ? "home-sermon-featured-img" : "home-sermon-stack-img"} />
      ) : (
        <div className={featured ? "home-sermon-featured-img home-sermon-img-placeholder" : "home-sermon-stack-img home-sermon-img-placeholder"} />
      )}
      <div className="home-sermon-overlay" />
      <div className={`home-sermon-play-btn${featured ? "" : " home-sermon-play-btn--sm"}`}>
        <svg width={featured ? 22 : 16} height={featured ? 22 : 16} viewBox="0 0 24 24" fill="currentColor">
          <polygon points="5 3 19 12 5 21 5 3" />
        </svg>
      </div>
      <div className="home-sermon-overlay-text">
        <p>{title}</p>
      </div>
    </Link>
  );
}

export default function HomePage() {
  const [latestSermons, setLatestSermons] = useState<Sermon[]>([]);

  useEffect(() => {
    apiFetch<SermonSeries[]>("/sermons/series/")
      .then((series) => {
        const all = series.flatMap((s) => s.sermons);
        all.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        setLatestSermons(all.slice(0, 3));
      })
      .catch(() => {});
  }, []);

  const [featured, ...rest] = latestSermons;

  return (
    <>
      <Hero />
      <WhoWeAre />
      <BeliefSection />
      <WhatWeDo />

      <UpcomingEvents />

      {/* Latest Sermons Preview */}
      {latestSermons.length > 0 && (
        <section className="home-sermons">
          <div className="home-section-container">
            <motion.div
              className="home-sermons-header"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <span className="home-sermons-label">
                <span className="home-sermons-dot" />
                CATCH UP
              </span>
              <h2 className="home-sermons-title">Recent Sermon Series</h2>
            </motion.div>

            <div className="home-sermons-featured-grid">
              {/* Featured large card */}
              {featured && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  <SermonCard img={featured.image} title={featured.title} featured />
                </motion.div>
              )}

              {/* Two stacked small cards */}
              {rest.length > 0 && (
                <div className="home-sermons-stack">
                  {rest.map((s, i) => (
                    <motion.div
                      key={s.id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: i * 0.15 }}
                      viewport={{ once: true }}
                    >
                      <SermonCard img={s.image} title={s.title} />
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            <div className="home-section-cta">
              <Link href="/sermons" className="home-section-link">
                View All Sermons
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      )}

      <JoinFellowship />
    </>
  );
}
