"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./Navbar.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link href="/" className="navbar-logo">
          <img
            src="/logo1r.png" 
            alt="Dunamis Fellowship"
            width={150}
            height={150}
            className="navbar-logo-img"
          />
       
        </Link>

        {/* Desktop Navigation */}
        <div className="navbar-links">
          <Link href="/" className={`navbar-link ${isActive("/") ? "active" : ""}`}>
            Home
          </Link>
          <Link href="/about" className={`navbar-link ${isActive("/about") ? "active" : ""}`}>
            About
          </Link>
          <Link href="/sermons" className={`navbar-link ${isActive("/sermons") ? "active" : ""}`}>
            Sermons
          </Link>
          <Link href="/ministries" className={`navbar-link ${isActive("/ministries") ? "active" : ""}`}>
            Ministries & Programs
          </Link>
          <Link href="/events" className={`navbar-link ${isActive("/events") ? "active" : ""}`}>
            Events
          </Link>
          <Link href="/gallery" className={`navbar-link ${isActive("/gallery") ? "active" : ""}`}>
            Gallery
          </Link>
          <Link href="/blog" className={`navbar-link ${isActive("/blog") ? "active" : ""}`}>
            Blog
          </Link>
          <Link href="/testimonies" className={`navbar-link ${isActive("/testimonies") ? "active" : ""}`}>
            Testimonies
          </Link>
          <Link href="/contact" className={`navbar-link ${isActive("/contact") ? "active" : ""}`}>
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
            <Link 
              href="/" 
              className={`navbar-mobile-link ${isActive("/") ? "active" : ""}`} 
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link 
              href="/about" 
              className={`navbar-mobile-link ${isActive("/about") ? "active" : ""}`} 
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link 
              href="/sermons" 
              className={`navbar-mobile-link ${isActive("/sermons") ? "active" : ""}`} 
              onClick={() => setIsOpen(false)}
            >
              Sermons
            </Link>
            <Link 
              href="/ministries" 
              className={`navbar-mobile-link ${isActive("/ministries") ? "active" : ""}`} 
              onClick={() => setIsOpen(false)}
            >
              Ministries & Programs
            </Link>
            <Link 
              href="/events" 
              className={`navbar-mobile-link ${isActive("/events") ? "active" : ""}`} 
              onClick={() => setIsOpen(false)}
            >
              Events
            </Link>
            <Link 
              href="/gallery" 
              className={`navbar-mobile-link ${isActive("/gallery") ? "active" : ""}`} 
              onClick={() => setIsOpen(false)}
            >
              Gallery
            </Link>
            <Link 
              href="/blog" 
              className={`navbar-mobile-link ${isActive("/blog") ? "active" : ""}`} 
              onClick={() => setIsOpen(false)}
            >
              Blog
            </Link>
            <Link 
              href="/testimonies" 
              className={`navbar-mobile-link ${isActive("/testimonies") ? "active" : ""}`} 
              onClick={() => setIsOpen(false)}
            >
              Testimonies
            </Link>
            <Link 
              href="/contact" 
              className={`navbar-mobile-link ${isActive("/contact") ? "active" : ""}`} 
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
          </div>

          <div className="navbar-mobile-cta">
            <Link
              href="/give"
              className="navbar-mobile-cta-button"
              onClick={() => setIsOpen(false)}
            >
             Partner with Us
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}


