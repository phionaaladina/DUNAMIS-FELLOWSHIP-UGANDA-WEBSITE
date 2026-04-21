"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import "./Navbar.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Close dropdown on route change
  useEffect(() => {
    setDropdownOpen(false);
    setIsOpen(false);
  }, [pathname]);

  const handleSectionLink = (hash: string) => {
    setDropdownOpen(false);
    setIsOpen(false);
    if (pathname === "/about") {
      const el = document.querySelector(hash);
      el?.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(`/about${hash}`);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link href="/" className="navbar-logo">
          <img
            src="/logo3.jpeg"
            alt="Dunamis Fellowship"
            width={190}
            height={190}
            className="navbar-logo-img"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="navbar-links">
          <Link href="/" className={`navbar-link ${isActive("/") ? "active" : ""}`}>
            Home
          </Link>

          {/* About dropdown */}
          <div className="navbar-dropdown-wrap" ref={dropdownRef}>
            <div className="navbar-link-row">
              <Link href="/about" className={`navbar-link ${isActive("/about") ? "active" : ""}`}>
                About Us
              </Link>
              <button
                className="dropdown-chevron-btn"
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-label="Toggle About submenu"
              >
                <svg
                  className={`dropdown-chevron ${dropdownOpen ? "open" : ""}`}
                  width="12" height="12" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="2.5"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
            </div>

            {dropdownOpen && (
              <div className="navbar-dropdown">
                <button className="dropdown-item" onClick={() => handleSectionLink("#vision-bearer")}>
                  Vision Bearer
                </button>
                <button className="dropdown-item" onClick={() => handleSectionLink("#vision-mission")}>
                  Vision &amp; Mission
                </button>
                <button className="dropdown-item" onClick={() => handleSectionLink("#beliefs")}>
                  Our Beliefs
                </button>
              </div>
            )}
          </div>

          <Link href="/sermons" className={`navbar-link ${isActive("/sermons") ? "active" : ""}`}>Sermons</Link>
          <Link href="/ministries" className={`navbar-link ${isActive("/ministries") ? "active" : ""}`}>Programs</Link>
          <Link href="/events" className={`navbar-link ${isActive("/events") ? "active" : ""}`}>Events</Link>
          <Link href="/gallery" className={`navbar-link ${isActive("/gallery") ? "active" : ""}`}>Gallery</Link>
          <Link href="/blog" className={`navbar-link ${isActive("/blog") ? "active" : ""}`}>Blog</Link>
          <Link href="/testimonies" className={`navbar-link ${isActive("/testimonies") ? "active" : ""}`}>Testimonies</Link>
          <Link href="/contact" className={`navbar-link ${isActive("/contact") ? "active" : ""}`}>Contact</Link>
        </div>

        {/* CTA */}
        <div className="navbar-cta">
          <Link href="/give" className="navbar-cta-button">Partner with Us</Link>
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
            <Link href="/" className={`navbar-mobile-link ${isActive("/") ? "active" : ""}`} onClick={() => setIsOpen(false)}>Home</Link>
            <Link href="/about" className={`navbar-mobile-link ${isActive("/about") ? "active" : ""}`} onClick={() => setIsOpen(false)}>About Us</Link>
            <button className="navbar-mobile-link dropdown-item-mobile" onClick={() => handleSectionLink("#vision-bearer")}>— Vision Bearer</button>
            <button className="navbar-mobile-link dropdown-item-mobile" onClick={() => handleSectionLink("#vision-mission")}>— Vision &amp; Mission</button>
            <button className="navbar-mobile-link dropdown-item-mobile" onClick={() => handleSectionLink("#beliefs")}>— Our Beliefs</button>
            <Link href="/sermons" className={`navbar-mobile-link ${isActive("/sermons") ? "active" : ""}`} onClick={() => setIsOpen(false)}>Sermons</Link>
            <Link href="/ministries" className={`navbar-mobile-link ${isActive("/ministries") ? "active" : ""}`} onClick={() => setIsOpen(false)}>Programs</Link>
            <Link href="/events" className={`navbar-link ${isActive("/events") ? "active" : ""}`} onClick={() => setIsOpen(false)}>Events</Link>
            <Link href="/gallery" className={`navbar-mobile-link ${isActive("/gallery") ? "active" : ""}`} onClick={() => setIsOpen(false)}>Gallery</Link>
            <Link href="/blog" className={`navbar-mobile-link ${isActive("/blog") ? "active" : ""}`} onClick={() => setIsOpen(false)}>Blog</Link>
            <Link href="/testimonies" className={`navbar-mobile-link ${isActive("/testimonies") ? "active" : ""}`} onClick={() => setIsOpen(false)}>Testimonies</Link>
            <Link href="/contact" className={`navbar-mobile-link ${isActive("/contact") ? "active" : ""}`} onClick={() => setIsOpen(false)}>Contact</Link>
          </div>
          <div className="navbar-mobile-cta">
            <Link href="/give" className="navbar-mobile-cta-button" onClick={() => setIsOpen(false)}>Partner with Us</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
