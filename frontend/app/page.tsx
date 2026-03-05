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
              <h3 className="home-event-card-title">Weekly Fellowship</h3>
              <p className="home-event-card-date">Every Tuesday, 5:00 PM – 8:30 PM</p>
              <p className="home-event-card-text">
                Join us every Tuesday at Amazing Grace Nur & Primary School, Opposite
                UNITE – Muni Campus, Arua City.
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
              <h3 className="home-event-card-title">The Gathering HASS #7</h3>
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
                <img src="/home1.JPG" alt="The Doctrine of Grace" className="home-sermon-img" />
                <div className="home-sermon-thumb-overlay"></div>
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
                <p className="home-sermon-meta">TheMAN &bull; Feb 3, 2026</p>
              </div>
            </Link>

            <Link href="/sermons" className="home-sermon-card">
              <div className="home-sermon-thumb">
                <img src="/eagle1.jpeg" alt="Stewardship and Responsibility" className="home-sermon-img" />
                <div className="home-sermon-thumb-overlay"></div>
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
                <p className="home-sermon-meta">TheMAN &bull; Feb 10, 2026</p>
              </div>
            </Link>

            <Link href="/sermons" className="home-sermon-card">
              <div className="home-sermon-thumb">
                <img src="/home3.JPG" alt="Faith That Works" className="home-sermon-img" />
                <div className="home-sermon-thumb-overlay"></div>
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
                <p className="home-sermon-meta">TheMAN &bull; Jan 27, 2026</p>
              </div>
            </Link>
          </div>

          <div className="home-section-cta">
            <Link href="/sermons" className="home-section-link">
              View All Sermons
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <JoinFellowship />
    </>
  );
}
