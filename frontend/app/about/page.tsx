
import Image from 'next/image';
import './about.css';

export default function AboutPage() {
  return (
    <div className="about-page">
      {/* Who We Are Section */}
      <section className="who-we-are">
        <div className="who-we-are-overlay"></div>
        <div className="who-we-are-content">
          <p className="section-label">ABOUT US</p>
          <h1 className="section-title">
            Who We Are
          </h1>
          <p className="section-description">
            A spirit-filled, word-driven ministry raising empowered disciples who
            walk in God's power and reflect the glory of Jesus Christ across the
            nations.
          </p>
        </div>
      </section>

      {/* TheMAN Profile Section */}
      <section className="profile-section">
        <div className="container">
          <div className="profile-grid">
            <div className="profile-content">
              <p className="profile-label">VISION BEARER</p>
              <h2 className="profile-title">
                TheMAN — Ngaka Brian
              </h2>
              
              <p className="profile-intro">
                Ngaka Brian, widely known as TheMAN, is a servant of God called and sent
                as an Apostle, Teacher, and Prophet to his generation. He is the Vision
                Bearer and Founder of Dunamis Fellowship Arua – U, a non-denominational
                apostolic fellowship raised to awaken men and women to the reality of
                Christ, the supremacy of His Lordship, and the demands of purpose in God.
              </p>
              
              <p className="profile-intro">
                His calling is marked by clarity of doctrine, depth of teaching, and a prophetic burden
                for alignment, maturity, and dominion in the Body of Christ.
              </p>

              <div className="mandate-box">
                <h3 className="mandate-title">
                  <span className="simple-icon">▪</span> Calling & Ministry Mandate
                </h3>
                <p className="mandate-description">
                  Rooted in the authority of the Word and the Spirit, Ngaka Brian carries a strong
                  teaching grace that unveils Scripture with precision while imparting life, conviction,
                  and spiritual intelligence.
                </p>
                <ul className="mandate-list">
                  <li>Righteousness and identity in Christ</li>
                  <li>The doctrine of grace</li>
                  <li>Spiritual responsibility and maturity</li>
                  <li>The practical outworking of faith in everyday life</li>
                </ul>
                <p className="mandate-footer">
                  He does not merely communicate information; he ministers revelation that produces understanding, stability, and growth.
                </p>
              </div>

              <div className="vision-mentorship-box">
                <h3 className="vision-title">
                  <span className="simple-icon">▪</span> Apostolic Vision & Mentorship
                </h3>
                <p className="vision-description">
                  As an apostolic voice, Ngaka Brian is deeply committed to raising men—men of
                  conscience, doctrine, purpose, and vision. Through Dunamis Fellowship, he mentors
                  students, young professionals, and emerging leaders, equipping them to walk
                  responsibly with God and to influence their spheres with truth, character, and power.
                </p>
              </div>

              <div className="roles-grid">
                <div className="role-card">
                  <div className="role-decorator"></div>
                  <h4 className="role-title">Author</h4>
                  <p className="role-description">
                    He has published books such as "The Vacist" and "The Definer", writings that challenge identity, purpose, and conscious living in Christ for Students. 
                  </p>
                </div>

                <div className="role-card">
                  <div className="role-decorator"></div>
                  <h4 className="role-title">Lawyer & Consultant</h4>
                  <p className="role-description">
                    Bringing intellectual rigor, ethical clarity, and leadership insight into
                    ministry administration.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="profile-image-wrapper">
              <img
                src="/VisionBearer1.jpeg"
                alt="Ngaka Brian - TheMAN"
                width={600}
                height={600}
                className="profile-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision and Mission Section */}
      <section className="vision-mission-section">
        <div className="vision-card">
          <div className="vision-overlay"></div>
          <div className="vision-content">
            <h2 className="vision-heading">
              Our Vision
            </h2>
            <p className="vision-text">
              "To raise a people who know God's Word deeply and walk in His power"
            </p>
          </div>
        </div>

        <div className="mission-card">
          <div className="container">
            <h2 className="mission-heading">
              Our Mission
            </h2>
            
            <div className="mission-grid">
              <div className="mission-item">
                <h3 className="mission-item-title">1. KNOW THE WORD</h3>
                <p className="mission-item-text">
                  Teaching the scriptures accurately, revealing God's truth for life and eternity
                </p>
              </div>

              <div className="mission-item">
                <h3 className="mission-item-title">2. WALK IN POWER</h3>
                <p className="mission-item-text">
                  Equipping believers to walk in God's power daily with bold faith
                </p>
              </div>

              <div className="mission-item">
                <h3 className="mission-item-title">3. SHAPED FOR IMPACT</h3>
                <p className="mission-item-text">
                  To mentor believers to live intentionally with integrity, influence and God-honouring prosperity
                </p>
              </div>

              <div className="mission-item">
                <h3 className="mission-item-title">4. CELEBRATE JESUS</h3>
                <p className="mission-item-text">
                  Build a vibrant & authentic community where Jesus Christ is honoured, His reality lived and Glory made visible
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Beliefs Section */}
      <section className="beliefs-section">
        <div className="container">
          <h2 className="beliefs-heading">
            Our Beliefs
          </h2>
          
          <div className="beliefs-card">
            <p className="beliefs-intro">
              We uphold the full gospel, grounded in the completed work of Jesus Christ
              through His death, burial, resurrection, ascension and second coming.
            </p>
            
            <ul className="beliefs-list">
              <li>The full gospel, grounded in the completed work of Jesus Christ.</li>
              <li>His death, burial, resurrection, ascension and second coming.</li>
              <li>Salvation, redemption and eternal life are fully secured for all who believe.</li>
              <li>The authority of Scripture as the Word of God.</li>
              <li>The ministry of the Holy Spirit in the life of the believer.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}