"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FaYoutube,
  FaFacebookF,
  FaInstagram,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaEnvelope,
} from "react-icons/fa";

import "./Footer.css";


export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* About */}
        <div className="footer-col">
          <img
            src="/logo1.jpeg"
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
          <h4>QUICK LINKS</h4>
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
          <h4>CONTACT US</h4>

          <div className="footer-contact-item">
            <div className="footer-contact-icon-box">
              <FaPhoneAlt />
            </div>
            <span>+256 777 399 206</span>
          </div>

          <div className="footer-contact-item">
            <div className="footer-contact-icon-box">
              <FaEnvelope />
            </div>
            <span>info@dunamisfellowshiparua-ug.org</span>
          </div>

          <div className="footer-contact-item">
            <div className="footer-contact-icon-box">
              <FaMapMarkerAlt />
            </div>
            <span>
              Muni Trading Centre <br />
              P.O. Box 341134, Arua, Uganda
            </span>
          </div>
        </div>

        {/* Fellowship + Social */}
        <div className="footer-col">
          <h4>FELLOWSHIP</h4>
          <p>
            Amazing Nur & Primary School
            Opposite <br />UNITE – MUNI Campus, Arua City
          </p>

          <div className="social-icons">
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              aria-label="YouTube"
            >
              <FaYoutube />
            </a>

            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>

            <a
              href="#"
              onClick={(e) => e.preventDefault()}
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
