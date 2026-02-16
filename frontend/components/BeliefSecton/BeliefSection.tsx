"use client";

import Link from "next/link";
import "./BeliefSection.css";

export default function BeliefSection() {
  return (
    <section className="belief-section">
      <div className="belief-container">
        {/* LEFT CONTENT */}
        <div className="belief-content">
          <span className="belief-badge">What We Believe</span>

          <h1 className="belief-title">
            Grounded In The Full Gospel
          </h1>

          <p className="belief-text">
            We uphold the full gospel, grounded in the completed work of Jesus
            Christ through His death, burial, resurrection, ascension and
            second coming. We believe that through His finished work,
            salvation, redemption and eternal life are fully secured for all
            who believe.
          </p>

          <Link href="/about" className="belief-button">
            Learn More About Us
          </Link>
        </div>

        {/* RIGHT CARD */}
        <div className="belief-quote-card">
          <p className="belief-quote">
            “For I am not ashamed of the gospel, because it is the power of God
            that brings salvation to everyone who believes.”
          </p>

          <span className="belief-reference">
            — Romans 1:16
          </span>
        </div>
      </div>
    </section>
  );
}
