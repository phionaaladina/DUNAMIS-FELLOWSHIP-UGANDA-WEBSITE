"use client";

import Link from "next/link";
import "./JoinFellowship.css";

export default function JoinFellowship() {
  return (
    <section className="join-section">
      <div className="join-container">
        <h2 className="join-title">Join The Fellowship</h2>

        <p className="join-text">
          Experience the power of God in community. Join us for our weekly
          fellowships and be part of a movement that&apos;s transforming lives.
        </p>

        <div className="join-actions">
          <Link href="/events" className="join-btn-primary">
            View Upcoming Events
          </Link>

          <Link href="/contact" className="join-btn-secondary">
            Get In Touch
          </Link>
        </div>
      </div>
    </section>
  );
}
