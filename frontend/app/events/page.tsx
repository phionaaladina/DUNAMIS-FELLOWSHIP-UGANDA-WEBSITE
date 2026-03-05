"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import "./events.css";

// Countdown Timer Component
function CountdownTimer({ targetDate }: { targetDate: string }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const target = new Date(targetDate).getTime();
      const diff = target - now;

      if (diff <= 0) {
        clearInterval(timer);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="countdown">
      <div className="countdown-item">
        <span className="countdown-number">{timeLeft.days}</span>
        <span className="countdown-label">Days</span>
      </div>
      <div className="countdown-separator">:</div>
      <div className="countdown-item">
        <span className="countdown-number">{timeLeft.hours}</span>
        <span className="countdown-label">Hours</span>
      </div>
      <div className="countdown-separator">:</div>
      <div className="countdown-item">
        <span className="countdown-number">{timeLeft.minutes}</span>
        <span className="countdown-label">Minutes</span>
      </div>
      <div className="countdown-separator">:</div>
      <div className="countdown-item">
        <span className="countdown-number">{timeLeft.seconds}</span>
        <span className="countdown-label">Seconds</span>
      </div>
    </div>
  );
}

// RSVP Modal Component
function RSVPModal({
  event,
  onClose,
}: {
  event: string;
  onClose: () => void;
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(
      `Thank you ${formData.name}! You have successfully registered for ${event}. We look forward to seeing you!`
    );
    onClose();
  };

  return (
    <div className="rsvp-overlay" onClick={onClose}>
      <div className="rsvp-modal" onClick={(e) => e.stopPropagation()}>
        <button className="rsvp-close" onClick={onClose}>
          &times;
        </button>
        <h3 className="rsvp-title">Register for {event}</h3>
        <p className="rsvp-subtitle">
          Fill in your details to secure your spot.
        </p>
        <form onSubmit={handleSubmit} className="rsvp-form">
          <div className="rsvp-field">
            <label htmlFor="rsvp-name">Full Name</label>
            <input
              type="text"
              id="rsvp-name"
              placeholder="Your full name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
            />
          </div>
          <div className="rsvp-field">
            <label htmlFor="rsvp-email">Email Address</label>
            <input
              type="email"
              id="rsvp-email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              required
            />
          </div>
          <div className="rsvp-field">
            <label htmlFor="rsvp-phone">Phone Number</label>
            <input
              type="tel"
              id="rsvp-phone"
              placeholder="+256 7XX XXX XXX"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              required
            />
          </div>
          <button type="submit" className="rsvp-submit">
            Confirm Registration
          </button>
        </form>
      </div>
    </div>
  );
}

const events = [
  {
    id: 1,
    title: "Weekly Fellowship",
    type: "weekly",
    typeLabel: "Weekly",
    description:
      "Join us for our weekly fellowship as we worship, learn, and grow together in the Word of God.",
    date: "Every Tuesday",
    time: "5:00 PM - 8:30 PM",
    location:
      "Amazing Grace Nur & Primary School, Opposite UNITE – Muni Campus, Arua City",
  },
  {
    id: 2,
    title: "Prayer Night",
    type: "special",
    typeLabel: "Special",
    description:
      "A night of intense prayer and intercession for the nations, the Church, and personal breakthroughs.",
    date: "March 7, 2026",
    time: "7:00 PM - 10:00 PM",
    location: "Amazing Nur & Primary School, Arua City",
  },
  {
    id: 3,
    title: "The Gathering HASS #7",
    type: "conference",
    typeLabel: "Conference",
    description:
      "Three days of intensive teaching, worship, and impartation for believers seeking deeper walk with God.",
    date: "April 18-20, 2026",
    time: "Full Day Event",
    location: "Arua City",
    countdown: "2026-04-18T09:00:00",
    featured: true,
  },
  {
    id: 4,
    title: "Leadership Retreat",
    type: "retreat",
    typeLabel: "Retreat",
    description:
      "A special retreat for emerging leaders to be equipped, empowered, and aligned for purpose.",
    date: "May 9-10, 2026",
    time: "Two Days",
    location: "To Be Announced",
  },
];

export default function EventsPage() {
  const [rsvpEvent, setRsvpEvent] = useState<string | null>(null);

  const featuredEvent = events.find((e) => e.featured);

  return (
    <div className="events-page">
      {/* RSVP Modal */}
      {rsvpEvent && (
        <RSVPModal event={rsvpEvent} onClose={() => setRsvpEvent(null)} />
      )}

      {/* Hero Section */}
      <section className="events-hero">
        <div className="events-hero-overlay"></div>
        <div className="events-hero-content">
          <p className="events-label">EVENTS &amp; CALENDAR</p>
          <h1 className="events-title">
            Join The Gathering
          </h1>
          <p className="events-subtitle">
            Be part of our upcoming events and experience the power of God in
            fellowship with believers.
          </p>
        </div>
      </section>

      {/* Countdown Banner for Featured Event */}
      {featuredEvent && featuredEvent.countdown && (
        <section className="events-countdown-banner">
          <div className="events-container">
            <div className="countdown-banner-content">
              <div className="countdown-banner-info">
                <span className="countdown-banner-badge">Coming Soon</span>
                <h2 className="countdown-banner-title">
                  {featuredEvent.title}
                </h2>
                <p className="countdown-banner-date">
                  {featuredEvent.date} | {featuredEvent.location}
                </p>
              </div>
              <div className="countdown-banner-timer">
                <CountdownTimer targetDate={featuredEvent.countdown} />
                <button
                  className="countdown-register-btn"
                  onClick={() => setRsvpEvent(featuredEvent.title)}
                >
                  Register Now
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Events Grid */}
      <section className="events-section">
        <div className="events-container">
          <span className="events-badge">Calendar</span>
          <h2 className="events-section-title">Upcoming Events</h2>

          <div className="events-grid">
            {events.map((event) => (
              <div key={event.id} className="event-card">
                <div className="event-header">
                  <span className={`event-type ${event.type}`}>
                    {event.typeLabel}
                  </span>
                  <svg
                    className="calendar-icon"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect
                      x="3"
                      y="4"
                      width="18"
                      height="18"
                      rx="2"
                      ry="2"
                    />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </div>
                <h3 className="event-title">{event.title}</h3>
                <p className="event-description">{event.description}</p>
                <div className="event-details">
                  <div className="detail-item">
                    <div className="card-icon-box">
                      <svg
                        className="detail-icon-small"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <rect
                          x="3"
                          y="4"
                          width="18"
                          height="18"
                          rx="2"
                          ry="2"
                        />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                      </svg>
                    </div>
                    <span>{event.date}</span>
                  </div>
                  <div className="detail-item">
                    <div className="card-icon-box">
                      <svg
                        className="detail-icon-small"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                    </div>
                    <span>{event.time}</span>
                  </div>
                  <div className="detail-item">
                    <div className="card-icon-box">
                      <svg
                        className="detail-icon-small"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </div>
                    <span>{event.location}</span>
                  </div>
                </div>
                <button
                  className="register-btn"
                  onClick={() => setRsvpEvent(event.title)}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                  Register / RSVP
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fellowship & CTA */}
      <section className="fellowship-cta-section">
        <div className="fellowship-info">
          <span className="join-badge">Join Us</span>
          <h2 className="fellowship-title">Weekly Fellowships</h2>
          <p className="fellowship-description">
            Join us every Tuesday as we gather to worship, learn, and grow
            together. Experience the power of God in community.
          </p>
          <div className="fellowship-details">
            <div className="detail-group">
              <div className="detail-icon-box">
                <svg
                  className="detail-icon-large"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div>
                <h4 className="detail-label">Location</h4>
                <p className="detail-text">
                  Amazing Grace Nur & primary School
                </p>
                <p className="detail-text">
                  Opposite UNITE – Muni Campus, Arua City
                </p>
              </div>
            </div>
            <div className="detail-group">
              <div className="detail-icon-box">
                <svg
                  className="detail-icon-large"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <div>
                <h4 className="detail-label">Time</h4>
                <p className="detail-time-text">
                  Every Tuesday, 5:00 PM - 8:30 PM
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="cta-card">
          <h3 className="cta-title">Never Miss An Event</h3>
          <p className="cta-description">
            Stay updated with our latest events, conferences, and special
            gatherings.
          </p>
          <button className="subscribe-btn">Subscribe to Updates</button>
        </div>
      </section>
    </div>
  );
}
