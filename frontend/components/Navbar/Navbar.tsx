"use client";

import { useState } from "react";
import Link from "next/link";
import "./Navbar.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link href="/" className="navbar-logo">
          <img
            src="/logo1.jpeg" 
            alt="Dunamis Fellowship"
            width={150}
            height={150}
            className="navbar-logo-img"
          />
       
        </Link>

        {/* Desktop Navigation */}
        <div className="navbar-links">
          <Link href="/" className="navbar-link active">
            Home
          </Link>
          <Link href="/about" className="navbar-link">
            About
          </Link>
          <Link href="/sermons" className="navbar-link">
            Sermons
          </Link>
          <Link href="/ministries" className="navbar-link">
            Ministries
          </Link>
          <Link href="/events" className="navbar-link">
            Events
          </Link>
          <Link href="/gallery" className="navbar-link">
            Gallery
          </Link>
          <Link href="/blog" className="navbar-link">
            Blog
          </Link>
          <Link href="/testimonies" className="navbar-link">
            Testimonies
          </Link>
          <Link href="/contact" className="navbar-link">
            Contact
          </Link>
        </div>

        {/* CTA */}
        <div className="navbar-cta">
          <Link href="/give" className="navbar-cta-button">
            Partner with Us
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="navbar-mobile-toggle"
          aria-label="Toggle menu"
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="navbar-mobile-menu">
          <div className="navbar-mobile-links">
            <Link href="/" className="navbar-mobile-link" onClick={() => setIsOpen(false)}>
              Home
            </Link>
            <Link href="/about" className="navbar-mobile-link" onClick={() => setIsOpen(false)}>
              About
            </Link>
            <Link href="/sermons" className="navbar-mobile-link" onClick={() => setIsOpen(false)}>
              Sermons
            </Link>
            <Link href="/ministries" className="navbar-mobile-link" onClick={() => setIsOpen(false)}>
              Ministries
            </Link>
            <Link href="/events" className="navbar-mobile-link" onClick={() => setIsOpen(false)}>
              Events
            </Link>
            <Link href="/gallery" className="navbar-mobile-link" onClick={() => setIsOpen(false)}>
              Gallery
            </Link>
            <Link href="/blog" className="navbar-mobile-link" onClick={() => setIsOpen(false)}>
              Blog
            </Link>
            <Link href="/testimonies" className="navbar-mobile-link" onClick={() => setIsOpen(false)}>
              Testimonies
            </Link>
            <Link href="/contact" className="navbar-mobile-link" onClick={() => setIsOpen(false)}>
              Contact
            </Link>
          </div>

          <div className="navbar-mobile-cta">
            <Link
              href="/give"
              className="navbar-mobile-cta-button"
              onClick={() => setIsOpen(false)}
            >
              Give
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}


