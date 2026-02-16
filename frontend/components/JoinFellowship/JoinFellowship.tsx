"use client";

import Link from "next/link";
import { FaMapMarkerAlt, FaRegClock } from "react-icons/fa";
import "./JoinFellowship.css";

export default function JoinFellowship() {
  return (
    <section className="join-section">
      <div className="join-container">
        
        {/* Weekly Fellowships Section */}
        <div className="weekly-fellowships">
          <h2 className="join-title">Weekly Fellowships</h2>
          <p className="join-text">
            Join us every Sunday as we gather to worship, learn, and grow together. 
            Experience the power of God in community.
          </p>

          <div className="weekly-details">
            <div className="weekly-detail-item">
              <div className="weekly-detail-icon">
                <FaMapMarkerAlt />
              </div>
              <div className="weekly-detail-content">
                <h4 className="weekly-detail-label">Location</h4>
                <p className="weekly-detail-value">
                  Amazing Nur &amp; Primary School<br />
                  Opposite UNITE – MUNI Campus, Arua City
                </p>
              </div>
            </div>

            <div className="weekly-detail-item">
              <div className="weekly-detail-icon">
                <FaRegClock />
              </div>
              <div className="weekly-detail-content">
                <h4 className="weekly-detail-label">Time</h4>
                <p className="weekly-detail-value">
                  Every Sunday, 10:00 AM - 1:00 PM
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider / Spacer if needed */}
        <div className="join-divider"></div>

        {/* Never Miss An Event Section */}
        <div className="event-update-cta">
          <h3 className="join-subtitle">Never Miss An Event</h3>
          <p className="join-subtext">Stay updated with our latest events</p>
          
          <div className="join-actions">
            <Link href="/events" className="join-btn-primary">
              View Upcoming Events
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
