"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FaYoutube,
  FaFacebookF,
  FaInstagram,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

import "./Footer.css";


export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* About */}
        <div className="footer-col">
          <img
            src="./logo1.jpeg"
            alt="Dunamis Fellowship Logo"
            className="footer-logo"
          
          />
          <p>
            A spirit-filled, word-driven ministry raising empowered disciples who
            walk in God&apos;s power and reflect the glory of Jesus Christ.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/sermons">Sermons</Link></li>
            <li><Link href="/events">Events</Link></li>
            <li><Link href="/blog">Blog</Link></li>
            <li><Link href="/give">Give</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h4>Contact Us</h4>

          <p className="footer-contact-item">
            <FaPhoneAlt className="footer-contact-icon" />
            <span>+256 777 399 206</span>
          </p>

          <p className="footer-contact-item">
            <FaMapMarkerAlt className="footer-contact-icon" />
            <span>
              Muni Trading Centre <br />
              P.O. Box 341134, Arua, Uganda
            </span>
          </p>
        </div>

        {/* Fellowship + Social */}
        <div className="footer-col">
          <h4>Fellowship</h4>
          <p>
            Amazing Nur & Primary School <br />
            Opposite UNITE – MUNI Campus, Arua City
          </p>

          <div className="social-icons">
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
            >
              <FaYoutube />
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar (Centered) */}
      <div className="footer-bottom">
        <p>© 2026 Dunamis Fellowship Arua - U. All rights reserved.</p>
      </div>
    </footer>
  );
}
