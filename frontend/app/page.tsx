import Link from "next/link";
import Hero from "@/components/Hero/Hero";
import BeliefSection from "@/components/BeliefSecton/BeliefSection";
import JoinFellowship from "@/components/JoinFellowship/JoinFellowship";
import UpcomingEvents from "@/components/UpcomingEvents/UpcomingEvents";
import "./home.css";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BeliefSection />

      {/* Upcoming Events Preview */}
      <UpcomingEvents />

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
