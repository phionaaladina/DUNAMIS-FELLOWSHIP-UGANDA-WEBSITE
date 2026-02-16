"use client";

import Link from "next/link";
import "./ministries.css";

export default function MinistriesPage() {
  return (
    <div className="ministries-page">
      {/* Hero Section */}
      <section className="ministries-hero">
        <div className="ministries-hero-overlay"></div>
        <div className="ministries-hero-content">
          <p className="ministries-label">SERVING GOD&apos;S PURPOSE</p>
          <h1 className="ministries-title">
            Ministries &amp;{" "}
            <span className="ministries-title-accent">Programs</span>
          </h1>
          <p className="ministries-subtitle">
            Through fellowships, conferences, outreach missions, and mentorship
            — we are raising a generation that knows God&apos;s Word deeply and
            walks in His power.
          </p>
        </div>
      </section>

      {/* Weekly Fellowship */}
      <section className="ministries-fellowship">
        <div className="ministries-container">
          <div className="fellowship-grid">
            <div className="fellowship-content">
              <p className="ministries-section-label">WEEKLY FELLOWSHIP</p>
              <h2 className="ministries-section-title">
                Join Us Every Sunday
              </h2>
              <p className="fellowship-description">
                Our weekly fellowship is the heartbeat of Dunamis Fellowship
                Arua – U. It is a time of powerful worship, sound teaching of
                the Word, and genuine fellowship in the Spirit. Whether you are a
                student, young professional, or family — you are welcome.
              </p>

              <div className="fellowship-details-grid">
                <div className="fellowship-detail-card">
                  <div className="fellowship-detail-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                  </div>
                  <div>
                    <h4>Day</h4>
                    <p>Every Sunday</p>
                  </div>
                </div>

                <div className="fellowship-detail-card">
                  <div className="fellowship-detail-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <div>
                    <h4>Time</h4>
                    <p>10:00 AM – 1:00 PM</p>
                  </div>
                </div>

                <div className="fellowship-detail-card">
                  <div className="fellowship-detail-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <h4>Venue</h4>
                    <p>
                      Amazing Nur &amp; Primary School, Opposite UNITE – MUNI
                      Campus, Arua City
                    </p>
                  </div>
                </div>
              </div>

              <div className="fellowship-note">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <p>
                  <strong>Note:</strong> Our fellowship venue may change as we
                  prepare to move to our permanent fellowship ground. Stay
                  connected for updates.
                </p>
              </div>
            </div>

            <div className="fellowship-image-wrapper">
              <img
                src="/home1.JPG"
                alt="Weekly Fellowship"
                className="fellowship-image"
              />
              <div className="fellowship-image-badge">
                <span>Every Sunday</span>
                <span>10 AM</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Special Programs */}
      <section className="ministries-programs">
        <div className="ministries-container">
          <p className="ministries-section-label center">SPECIAL PROGRAMS</p>
          <h2 className="ministries-section-title center">
            Beyond The Weekly Gathering
          </h2>
          <p className="ministries-section-desc">
            In addition to our weekly fellowships, Dunamis Fellowship organizes
            special programs designed to deepen faith, build community, and
            extend God&apos;s love to those in need.
          </p>

          <div className="programs-grid">
            {/* Conferences */}
            <div className="program-card">
              <div className="program-card-icon">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <h3 className="program-card-title">Conferences</h3>
              <p className="program-card-text">
                Major gatherings that bring believers together for intensive
                teaching, impartation, and spiritual renewal. Our conferences
                feature sound doctrine, worship, and prophetic ministry.
              </p>
              <div className="program-card-features">
                <span>Teaching Sessions</span>
                <span>Worship</span>
                <span>Prophetic Ministry</span>
              </div>
            </div>

            {/* Retreats */}
            <div className="program-card">
              <div className="program-card-icon">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
              </div>
              <h3 className="program-card-title">Retreats</h3>
              <p className="program-card-text">
                Set apart from the daily routine, our retreats create space for
                deep reflection, personal encounter with God, and spiritual
                recalibration for purpose and destiny.
              </p>
              <div className="program-card-features">
                <span>Personal Encounter</span>
                <span>Reflection</span>
                <span>Rest &amp; Renewal</span>
              </div>
            </div>

            {/* Prayer Nights */}
            <div className="program-card">
              <div className="program-card-icon">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <h3 className="program-card-title">Prayer Nights</h3>
              <p className="program-card-text">
                Dedicated nights of prayer, intercession, and spiritual warfare.
                We gather to seek God&apos;s face, stand in the gap, and contend
                for His purposes in our lives, community, and nation.
              </p>
              <div className="program-card-features">
                <span>Intercession</span>
                <span>Worship</span>
                <span>Spiritual Warfare</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Outreach Missions */}
      <section className="ministries-outreach">
        <div className="ministries-outreach-overlay"></div>
        <div className="ministries-container">
          <div className="outreach-content">
            <p className="ministries-section-label">OUTREACH MISSIONS</p>
            <h2 className="outreach-title">
              Taking The Gospel Beyond The Walls
            </h2>
            <p className="outreach-text">
              We are committed to reaching the unreached, ministering to
              communities, and demonstrating the love of Christ through
              practical outreach. Our missions include community evangelism,
              welfare support, and campus outreach programs.
            </p>
            <div className="outreach-highlights">
              <div className="outreach-highlight">
                <div className="outreach-highlight-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </div>
                <span>Community Evangelism</span>
              </div>
              <div className="outreach-highlight">
                <div className="outreach-highlight-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </div>
                <span>Welfare &amp; Support</span>
              </div>
              <div className="outreach-highlight">
                <div className="outreach-highlight-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                  </svg>
                </div>
                <span>Campus Outreach</span>
              </div>
            </div>
            <Link href="/events" className="outreach-btn">
              See Upcoming Outreach Events
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="ministries-cta">
        <div className="ministries-container">
          <h2 className="ministries-cta-title">Get Involved</h2>
          <p className="ministries-cta-text">
            Whether you want to serve, volunteer, or simply be part of the
            fellowship — there is a place for you at Dunamis.
          </p>
          <div className="ministries-cta-buttons">
            <Link href="/contact" className="ministries-cta-btn primary">
              Connect With Us
            </Link>
            <Link href="/give" className="ministries-cta-btn secondary">
              Partner With Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
