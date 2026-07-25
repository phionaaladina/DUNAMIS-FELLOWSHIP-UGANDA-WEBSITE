"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { apiPost } from "@/lib/api";
import Link from "next/link";
import { FaPhoneAlt, FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";
import "./contact.css";

export default function ContactPage() {
  return (
    <Suspense fallback={null}>
      <ContactPageContent />
    </Suspense>
  );
}

function ContactPageContent() {
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    if (searchParams.get("volunteer") === "true") {
      setFormData((prev) => ({ ...prev, subject: "volunteer" }));
    }
  }, [searchParams]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const [isSubmitted, setIsSubmitted] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await apiPost("/contact/", {
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      });
      setIsSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      console.error(err);
      alert("Failed to send your message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-overlay"></div>
        <div className="contact-hero-content">
          <h1 className="contact-title">
            Contact Us
          </h1>
          <p className="contact-subtitle">Connect with us for prayer, partnership, or any questions you may have.</p>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="contact-main">
        <div className="contact-container">
          <div className="contact-grid">
            {/* Info Side */}
            <div className="contact-info">
              <h2 className="contact-info-title">Reach Out To Us</h2>
              <p className="contact-info-text">
                Dunamis Fellowship Arua – U is always open to connect with you.
                Whether for prayer, partnership, or inquiries, we are here for
                you.
              </p>

              <div className="contact-details">
                <div className="contact-detail-item">
                  <div className="contact-detail-icon">
                    <FaPhoneAlt />
                  </div>
                  <div>
                    <h4 className="contact-detail-label">Phone</h4>
                    <p className="contact-detail-value">+256 394 529 031</p>
                    <p className="contact-detail-value">WhatsApp: +256 777 399 206</p>
                  </div>
                </div>

                <div className="contact-detail-item">
                  <div className="contact-detail-icon">
                    <FaEnvelope />
                  </div>
                  <div>
                    <h4 className="contact-detail-label">Email</h4>
                    <p className="contact-detail-value">
                      info@dunamisfa.org
                    </p>
                  </div>
                </div>

                <div className="contact-detail-item">
                  <div className="contact-detail-icon">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <h4 className="contact-detail-label">Address</h4>
                    <p className="contact-detail-value">
                      Muni Trading Centre
                      <br />
                      P.O. Box 341134, Arua, Uganda
                    </p>
                  </div>
                </div>
              </div>

              {/* Fellowship Location */}
              <div className="contact-fellowship-box">
                <h4 className="contact-fellowship-title">
                  Fellowship Location
                </h4>
                <p className="contact-fellowship-text">
                  Amazing Grace Nur & primary School
                  <br />
                  Opposite UNITE – Muni Campus, Arua City
                </p>
                <p className="contact-fellowship-time">
                  Every Tuesday | 5:00 PM – 8:30 PM
                </p>
              </div>
            </div>

            {/* Form Side */}
            <div className="contact-form-wrapper">
              {!isSubmitted ? (
                <>
                  <h3 className="contact-form-title">Send Us A Message</h3>
                  <form onSubmit={handleSubmit} className="contact-form">
                    <div className="form-group">
                      <label htmlFor="name">Full Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="email">Email Address</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="subject">Subject</label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select a subject</option>
                        <option value="general">General Inquiry</option>
                        <option value="prayer">Prayer Request</option>
                        <option value="partnership">Partnership</option>
                        <option value="volunteer">Volunteer</option>
                        <option value="events">Events &amp; Programs</option>
                        <option value="testimony">Share A Testimony</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="message">Message</label>
                      <textarea
                        id="message"
                        name="message"
                        placeholder="Write your message here..."
                        rows={6}
                        value={formData.message}
                        onChange={handleChange}
                        required
                      ></textarea>
                    </div>

                    <button type="submit" className="contact-submit-btn" disabled={isSubmitting}>
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </button>
                  </form>
                </>
              ) : (
                <div className="contact-success">
                  <div className="contact-success-icon">
                    <svg
                      width="64"
                      height="64"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <h3 className="contact-success-title">Message Sent!</h3>
                  <p className="contact-success-text">
                    Thank you for reaching out to Dunamis. We have received your
                    message and our team will get back to you shortly.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="contact-success-btn"
                  >
                    Send Another Message
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map / CTA */}
      <section className="contact-cta">
        <div className="contact-container">
          <h2 className="contact-cta-title">Join Us This Tuesday</h2>
          <p className="contact-cta-text">
            Come experience the power of God in fellowship, worship, and the
            Word. Everyone is welcome!
          </p>
          <div className="contact-cta-buttons">
            <Link href="/events" className="contact-cta-btn primary">
              View Events
            </Link>
            <Link href="/about" className="contact-cta-btn secondary">
              Learn About Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
