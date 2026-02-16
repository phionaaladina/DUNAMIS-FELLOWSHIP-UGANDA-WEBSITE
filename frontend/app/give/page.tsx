"use client";

import Link from "next/link";
import "./give.css";

export default function GivePage() {
  return (
    <div className="give-page">
      {/* Hero Section */}
      <section className="give-hero">
        <div className="give-hero-overlay"></div>
        <div className="give-hero-content">
          <p className="give-label">PARTNER WITH US</p>
          <h1 className="give-title">
            Give Unto <span className="give-title-accent">The Lord</span>
          </h1>
          <p className="give-subtitle">
            Your generous giving supports the work of the ministry — reaching
            souls, equipping believers, and advancing God&apos;s Kingdom across
            the nations.
          </p>
        </div>
      </section>

      {/* Scripture Banner */}
      <section className="give-scripture">
        <div className="give-container">
          <blockquote className="give-verse">
            &ldquo;Each of you should give what you have decided in your heart
            to give, not reluctantly or under compulsion, for God loves a
            cheerful giver.&rdquo;
          </blockquote>
          <p className="give-verse-ref">— 2 Corinthians 9:7</p>
        </div>
      </section>

      {/* Giving Options */}
      <section className="give-options">
        <div className="give-container">
          <p className="give-section-label">HOW TO GIVE</p>
          <h2 className="give-section-title">Bank Transfer Details</h2>
          <p className="give-section-desc">
            You can partner with us by making a direct bank transfer to any of
            the accounts below. Please use your name as the reference.
          </p>

          <div className="give-cards">
            {/* Ministry Account */}
            <div className="give-card">
              <div className="give-card-header">
                <div className="give-card-icon">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M3 21h18" />
                    <path d="M3 10h18" />
                    <path d="M5 6l7-3 7 3" />
                    <path d="M4 10v11" />
                    <path d="M20 10v11" />
                    <path d="M8 14v3" />
                    <path d="M12 14v3" />
                    <path d="M16 14v3" />
                  </svg>
                </div>
                <span className="give-card-badge ministry">
                  Ministry Account
                </span>
              </div>
              <h3 className="give-card-title">Dunamis Fellowship Arua – U LTD</h3>
              <div className="give-card-details">
                <div className="give-detail-row">
                  <span className="give-detail-label">Bank</span>
                  <span className="give-detail-value">Centenary Bank Uganda</span>
                </div>
                <div className="give-detail-row">
                  <span className="give-detail-label">Account No.</span>
                  <span className="give-detail-value account-number">
                    3100121185
                  </span>
                </div>
                <div className="give-detail-row">
                  <span className="give-detail-label">Account Name</span>
                  <span className="give-detail-value">
                    Dunamis Fellowship Arua – U LTD
                  </span>
                </div>
              </div>
              <div className="give-card-footer">
                <p className="give-card-note">
                  For tithes, offerings, missions support, and ministry projects
                </p>
              </div>
            </div>

            {/* Man of God Account */}
            <div className="give-card">
              <div className="give-card-header">
                <div className="give-card-icon mog">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </div>
                <span className="give-card-badge mog">Sow Into The Man of God</span>
              </div>
              <h3 className="give-card-title">Ngaka Brian</h3>
              <div className="give-card-details">
                <div className="give-detail-row">
                  <span className="give-detail-label">Bank</span>
                  <span className="give-detail-value">Equity Bank Uganda</span>
                </div>
                <div className="give-detail-row">
                  <span className="give-detail-label">Account No.</span>
                  <span className="give-detail-value account-number">
                    1023101595775
                  </span>
                </div>
                <div className="give-detail-row">
                  <span className="give-detail-label">Account Name</span>
                  <span className="give-detail-value">Ngaka Brian</span>
                </div>
              </div>
              <div className="give-card-footer">
                <p className="give-card-note">
                  For personal seed, pastoral appreciation, and kingdom investment
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Give Section */}
      <section className="give-why">
        <div className="give-container">
          <h2 className="give-why-title">Your Giving Makes A Difference</h2>
          <div className="give-why-grid">
            <div className="give-why-item">
              <div className="give-why-icon">
                <svg
                  width="28"
                  height="28"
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
              </div>
              <h4 className="give-why-item-title">Reaching Souls</h4>
              <p className="give-why-item-text">
                Supporting evangelism, outreach missions, and soul-winning
                campaigns across communities.
              </p>
            </div>
            <div className="give-why-item">
              <div className="give-why-icon">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
              </div>
              <h4 className="give-why-item-title">Equipping Believers</h4>
              <p className="give-why-item-text">
                Funding teaching resources, Bible study materials, and
                discipleship programs for spiritual growth.
              </p>
            </div>
            <div className="give-why-item">
              <div className="give-why-icon">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </div>
              <h4 className="give-why-item-title">Kingdom Advancement</h4>
              <p className="give-why-item-text">
                Expanding the ministry&apos;s reach through media, conferences,
                and strategic kingdom initiatives.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="give-cta">
        <div className="give-container">
          <h2 className="give-cta-title">Have Questions About Giving?</h2>
          <p className="give-cta-text">
            We&apos;d love to hear from you. Reach out and let us walk with you in
            your journey of partnership.
          </p>
          <Link href="/contact" className="give-cta-btn">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
