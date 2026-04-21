"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { apiFetch } from "@/lib/api";

interface EventData {
  id: number;
  title: string;
  type: string;
  type_label: string;
  description: string;
  date_text: string;
  time_text: string;
  location: string;
  is_featured: boolean;
}

export default function UpcomingEvents() {
  const [events, setEvents] = useState<EventData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<EventData[]>("/events/")
      .then((data) => setEvents(data.slice(0, 3)))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="home-events">
      <div className="home-section-container">
        <motion.div
          className="home-section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="home-section-badge">Upcoming Events</span>
          <h2 className="home-section-title">Don&apos;t Miss Out</h2>
          <p className="home-section-subtitle">
            Join us for powerful gatherings, conferences, and fellowship moments
            that will strengthen your faith.
          </p>
        </motion.div>

        <div className="home-events-grid">
          {loading ? (
            <p style={{ color: "#888", gridColumn: "1/-1", textAlign: "center" }}>
              Loading events...
            </p>
          ) : events.length === 0 ? (
            <p style={{ color: "#888", gridColumn: "1/-1", textAlign: "center" }}>
              No upcoming events at the moment.
            </p>
          ) : (
            events.map((event, i) => (
              <motion.div
                key={event.id}
                className="home-event-card"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                viewport={{ once: true }}
              >
                <span className={`home-event-type ${event.type}`}>
                  {event.type_label}
                </span>
                <h3 className="home-event-card-title">{event.title}</h3>
                <p className="home-event-card-date">{event.date_text}</p>
                <p className="home-event-card-text">{event.description}</p>
              </motion.div>
            ))
          )}
        </div>

        <div className="home-section-cta">
          <Link href="/events" className="home-section-link">
            View All Events
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
