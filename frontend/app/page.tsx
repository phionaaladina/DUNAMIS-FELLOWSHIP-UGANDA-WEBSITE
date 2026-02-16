import Link from "next/link";
import Hero from "@/components/Hero/Hero";
import BeliefSection from "@/components/BeliefSecton/BeliefSection";
import JoinFellowship from "@/components/JoinFellowship/JoinFellowship";
import "./home.css";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BeliefSection />

      {/* Upcoming Events Preview */}
      <section className="home-events">
        <div className="home-section-container">
          <div className="home-section-header">
            <span className="home-section-badge">Upcoming Events</span>
            <h2 className="home-section-title">Don&apos;t Miss Out</h2>
            <p className="home-section-subtitle">
              Join us for powerful gatherings, conferences, and fellowship
              moments that will strengthen your faith.
            </p>
          </div>

          <div className="home-events-grid">
            <div className="home-event-card">
              <span className="home-event-type weekly">Weekly</span>
              <h3 className="home-event-card-title">Sunday Fellowship</h3>
              <p className="home-event-card-date">Every Sunday, 10:00 AM</p>
              <p className="home-event-card-text">
                Weekly fellowship at Amazing Nur &amp; Primary School, Opposite
                UNITE – MUNI Campus, Arua City.
              </p>
            </div>

            <div className="home-event-card">
              <span className="home-event-type special">Special</span>
              <h3 className="home-event-card-title">Prayer &amp; Worship Night</h3>
              <p className="home-event-card-date">March 7, 2026</p>
              <p className="home-event-card-text">
                A night of deep intercession, prophetic worship, and encounters
                with the Holy Spirit.
              </p>
            </div>

            <div className="home-event-card">
              <span className="home-event-type conference">Conference</span>
              <h3 className="home-event-card-title">Annual Conference 2026</h3>
              <p className="home-event-card-date">April 18 - 20, 2026</p>
              <p className="home-event-card-text">
                Three days of powerful ministry, impartation, and fellowship
                with believers across the region.
              </p>
            </div>
          </div>

          <div className="home-section-cta">
            <Link href="/events" className="home-section-link">
              View All Events
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Sermons Preview */}
      <section className="home-sermons">
        <div className="home-section-container">
          <div className="home-section-header">
            <span className="home-section-badge">The Word of God</span>
            <h2 className="home-section-title">Latest Sermons</h2>
            <p className="home-section-subtitle">
              Be equipped with the Word of God through our video and audio
              messages from our fellowship gatherings.
            </p>
          </div>

          <div className="home-sermons-grid">
            <Link href="/sermons" className="home-sermon-card">
              <div className="home-sermon-thumb">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                <span className="home-sermon-badge video">Video</span>
                <div className="home-sermon-play">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>
              </div>
              <div className="home-sermon-info">
                <p className="home-sermon-series">Foundation of Faith</p>
                <h3 className="home-sermon-title">The Doctrine of Grace</h3>
                <p className="home-sermon-meta">Ngaka Brian &bull; Feb 3, 2026</p>
              </div>
            </Link>

            <Link href="/sermons" className="home-sermon-card">
              <div className="home-sermon-thumb">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                <span className="home-sermon-badge video">Video</span>
                <div className="home-sermon-play">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>
              </div>
              <div className="home-sermon-info">
                <p className="home-sermon-series">Practical Faith</p>
                <h3 className="home-sermon-title">Stewardship and Responsibility</h3>
                <p className="home-sermon-meta">Ngaka Brian &bull; Feb 10, 2026</p>
              </div>
            </Link>

            <Link href="/sermons" className="home-sermon-card">
              <div className="home-sermon-thumb">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1">
                  <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                  <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
                </svg>
                <span className="home-sermon-badge audio">Audio</span>
                <div className="home-sermon-play">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>
              </div>
              <div className="home-sermon-info">
                <p className="home-sermon-series">Foundation of Faith</p>
                <h3 className="home-sermon-title">Faith That Works</h3>
                <p className="home-sermon-meta">Ngaka Brian &bull; Jan 27, 2026</p>
              </div>
            </Link>
          </div>

          <div className="home-section-cta">
            <Link href="/sermons" className="home-section-link">
              Browse All Sermons
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Vision Bearers / About */}
      <section className="home-about">
        <div className="home-section-container">
          <div className="home-about-grid">
            <div>
              <span className="home-about-badge">Our Vision</span>
              <h2 className="home-about-title">
                Raising Empowered Disciples Across The Nations
              </h2>
              <p className="home-about-text">
                Dunamis Fellowship Arua-U is a spirit-filled, word-driven
                ministry committed to raising empowered disciples who walk in
                God&apos;s power and reflect the glory of Jesus Christ.
              </p>
              <p className="home-about-text">
                Under the leadership of the man of God, <strong>Ngaka Brian</strong>,
                we are a growing community of believers passionate about the
                Word, worship, and walking in the fullness of the Spirit.
              </p>
              <Link href="/about" className="home-about-link">
                Learn More About Us
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
            </div>

            <div className="home-about-images">
              <div className="home-about-img">
                <img src="/VisionBearer1.jpeg" alt="Ngaka Brian ministering" />
              </div>
              <div className="home-about-img">
                <img src="/VisionBearer2.jpg" alt="Fellowship moment" />
              </div>
              <div className="home-about-img">
                <img src="/VisionBearer3.jpg" alt="Dunamis Fellowship worship" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonies Preview */}
      <section className="home-testimonies">
        <div className="home-section-container">
          <div className="home-section-header">
            <span className="home-section-badge">God Is Faithful</span>
            <h2 className="home-section-title">What God Has Done</h2>
            <p className="home-section-subtitle">
              Hear life-changing testimonies from our fellowship. What God has
              done for others, He can do for you.
            </p>
          </div>

          <div className="home-testimonies-grid">
            <div className="home-testimony-card">
              <div className="home-testimony-quote">&ldquo;</div>
              <p className="home-testimony-text">
                For three years, I suffered from chronic back pain that doctors
                couldn&apos;t explain. After the prayer night, I felt the Lord&apos;s
                healing touch. Today, I&apos;m completely pain-free!
              </p>
              <div className="home-testimony-author">
                <div className="home-testimony-avatar">
                  <img src="/gallery1.jpeg" alt="Sarah Mukisa" />
                </div>
                <div>
                  <p className="home-testimony-name">Sarah Mukisa</p>
                  <p className="home-testimony-category">Healing</p>
                </div>
              </div>
            </div>

            <div className="home-testimony-card">
              <div className="home-testimony-quote">&ldquo;</div>
              <p className="home-testimony-text">
                After months of unemployment, I joined the prayer group. Within
                two weeks, I received three job offers. God provided beyond what
                I could imagine!
              </p>
              <div className="home-testimony-author">
                <div className="home-testimony-avatar">
                  <img src="/gallery2.jpeg" alt="David Okello" />
                </div>
                <div>
                  <p className="home-testimony-name">David Okello</p>
                  <p className="home-testimony-category">Provision</p>
                </div>
              </div>
            </div>

            <div className="home-testimony-card">
              <div className="home-testimony-quote">&ldquo;</div>
              <p className="home-testimony-text">
                My marriage was on the brink of divorce. The fellowship
                surrounded us with prayer and counseling. Today, my husband and
                I are stronger than ever!
              </p>
              <div className="home-testimony-author">
                <div className="home-testimony-avatar">
                  <img src="/gallery3.jpeg" alt="Grace Atim" />
                </div>
                <div>
                  <p className="home-testimony-name">Grace Atim</p>
                  <p className="home-testimony-category">Restoration</p>
                </div>
              </div>
            </div>
          </div>

          <div className="home-section-cta">
            <Link href="/testimonies" className="home-section-link">
              Read More Testimonies
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="home-gallery">
        <div className="home-section-container">
          <div className="home-section-header">
            <span className="home-section-badge">Captured Moments</span>
            <h2 className="home-section-title">Photo Gallery</h2>
            <p className="home-section-subtitle">
              Relive the powerful moments from our gatherings and events.
            </p>
          </div>

          <div className="home-gallery-grid">
            <Link href="/gallery" className="home-gallery-item">
              <img src="/home1.JPG" alt="Fellowship moment" />
              <div className="home-gallery-overlay">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
            </Link>
            <Link href="/gallery" className="home-gallery-item">
              <img src="/gallery1.jpeg" alt="Worship service" />
              <div className="home-gallery-overlay">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
            </Link>
            <Link href="/gallery" className="home-gallery-item">
              <img src="/gallery2.jpeg" alt="Prayer night" />
              <div className="home-gallery-overlay">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
            </Link>
            <Link href="/gallery" className="home-gallery-item">
              <img src="/home2.JPG" alt="Community outreach" />
              <div className="home-gallery-overlay">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
            </Link>
            <Link href="/gallery" className="home-gallery-item">
              <img src="/gallery3.jpeg" alt="Youth gathering" />
              <div className="home-gallery-overlay">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
            </Link>
          </div>

          <div className="home-section-cta">
            <Link href="/gallery" className="home-section-link outline">
              View Full Gallery
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Give CTA Banner */}
      <section className="home-give-banner">
        <div className="home-section-container">
          <div className="home-give-content">
            <div className="home-give-text">
              <h2>Partner With Us In This Vision</h2>
              <p>
                Your generous giving supports the spread of the gospel, equips
                believers, and transforms communities across the nation.
              </p>
            </div>
            <Link href="/give" className="home-give-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              Give Now
            </Link>
          </div>
        </div>
      </section>

      <JoinFellowship />
    </>
  );
}
