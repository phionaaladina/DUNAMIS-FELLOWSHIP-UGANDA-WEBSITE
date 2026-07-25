
"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import './about.css';

export default function AboutPage() {
  const fadeUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" }
  };
  const fadeUpTransition = { duration: 0.8, ease: "easeOut" as const };

  const staggerContainer = {
    initial: {},
    whileInView: {
      transition: {
        staggerChildren: 0.15
      }
    },
    viewport: { once: true, margin: "-100px" }
  };

  return (
    <div className="about-page">
      {/* Who We Are Section */}
      <section className="who-we-are">
        <div className="who-we-are-overlay"></div>
        <motion.div 
          className="who-we-are-content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h1 className="section-title">
            Who We Are
          </h1>
          <p className="section-description">Raising empowered disciples who reflect the glory of Jesus Christ.</p>
        </motion.div>
      </section>

      {/* TheMAN Profile Section */}
      <section className="profile-section" id="vision-bearer">
        <div className="profile-container">
          <div className="profile-layout reverse">
            {/* Left: Detailed Content - Flowing Narrative */}
            <motion.div 
              className="profile-details"
              {...fadeUp} transition={fadeUpTransition}
            >
              <div className="profile-bio-card">
                <span className="vm-badge"><span className="vm-dot" />Our Visionary</span>
                <p className="profile-quote">
                  Dunamis was birthed from a prophetic burden to awaken a generation to the supremacy of Christ.
                </p>
                <div className="profile-text-content">
                  <p className="profile-text">
                    At the heart of this movement is <strong>Ngaka Brian</strong>—widely known as <strong><em>TheMAN</em></strong>.
                    His calling as an Apostle and Teacher has been the foundational force behind Dunamis Fellowship Arua – U, 
                    steering it toward the mandate of raising men and women who walk in spiritual intelligence and dominion, 
                    with a core ministry focus on <em>Doctrine, Alignment and Spiritual Maturity</em>.
                  </p>
                  <p className="profile-text">
                    A seasoned <strong>Lawyer and Consultant</strong> by profession, his life is dedicated to unveiling 
                    the depths of Scripture with precision. He has authored seminal works including 
                    <strong> &quot;The Vacist&quot;</strong> and <strong>&quot;The Definer&quot;</strong>, ensuring that the Body of Christ 
                    moves beyond mere information into life-transforming revelation and maturity.
                  </p>
                </div>
              </div>

              <div className="mandate-feature-card">
                <div className="feature-header">
                  <h3 className="feature-title">Prophetic Burden &amp; Apostolic Mentorship</h3>
                </div>
                <p className="feature-text">
                  A mandate rooted in the authority of the Spirit, calling the church back to alignment,
                  character, and the practical outworking of faith in every sphere of life. Beyond the pulpit,
                  he is committed to raising men of conscience through intentional discipleship, equipping the
                  next generation to lead with truth and power.
                </p>
              </div>
            </motion.div>

            {/* Right: Image Card with Floating Name */}
            <motion.div 
              className="profile-visual"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
            >
              <div className="profile-media-wrapper">
                <img src="/VisionBearer31.png" alt="Apostle Ngaka Brian — TheMAN" className="profile-hero-img" />
                <div className="profile-media-overlay"></div>
                
                <div className="profile-badge-float">
                  <span className="profile-role-tag">Vision Bearer</span>
                  <h2 className="profile-hero-name"><em>TheMAN</em> — <br/>Apostle Ngaka Brian</h2>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision and Mission Section */}
      <section className="vm-section" id="vision-mission">
        <div className="vm-inner">
          <motion.div 
            className="vm-header"
            {...fadeUp}
          >
            <span className="vm-badge"><span className="vm-dot" />Our Purpose</span>
            <h2 className="vm-heading">Vision &amp; Mission</h2>
            <p className="vm-vision-quote">&ldquo;To raise a people who know God&apos;s Word deeply and walk in His power&rdquo;</p>
          </motion.div>

          <motion.div 
            className="vm-timeline"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
          >
            {([
              { num: "01", title: "KNOW THE WORD", text: "Teaching the scriptures accurately, revealing God's truth for life and eternity." },
              { num: "02", title: "WALK IN POWER", text: "Equipping believers to walk in God's power daily with bold faith." },
              { num: "03", title: "SHAPED FOR IMPACT", text: "Mentoring believers to live intentionally with integrity, influence and God-honouring prosperity." },
              { num: "04", title: "CELEBRATE JESUS", text: "Building a vibrant community where Jesus Christ is honoured, His reality lived and Glory made visible." },
            ] as { num: string; title: string; text: string }[]).map((item) => (
              <motion.div 
                key={item.num} 
                className="vm-item"
                variants={{
                  initial: { opacity: 0, x: -20 },
                  whileInView: { opacity: 1, x: 0 }
                }}
                transition={{ duration: 0.6 }}
              >
                <div className="vm-item-marker">
                  <span className="vm-item-num">{item.num}</span>
                  <div className="vm-item-line" />
                </div>
                <div className="vm-item-body">
                  <h3 className="vm-item-title">{item.title}</h3>
                  <p className="vm-item-text">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Beliefs Section */}
      <section className="beliefs-new-section" id="beliefs">
        <motion.div 
          className="beliefs-left"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="vm-badge light"><span className="vm-dot" />What We Believe</span>
          <h2 className="beliefs-new-heading">Our Beliefs</h2>
          <p className="beliefs-new-intro">
            We uphold the full gospel, grounded in the completed work of Jesus Christ
            through His death, burial, resurrection, ascension and second coming.
          </p>
        </motion.div>
        <motion.div 
          className="beliefs-right"
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
        >
          {([
            { title: "The Full Gospel", text: "Grounded in the completed work of Jesus Christ — His death, burial, resurrection, ascension and second coming." },
            { title: "Salvation & Redemption", text: "Eternal life is fully secured for all who believe through faith in Jesus Christ alone." },
            { title: "Authority of Scripture", text: "The Bible is the inspired, authoritative Word of God — the foundation for all truth and living." },
            { title: "Ministry of the Holy Spirit", text: "The Holy Spirit is active in the life of every believer, empowering, convicting and transforming." },
            { title: "The Church", text: "The Church is the Body of Christ, called to make disciples of all nations and reflect His glory." },
          ] as { title: string; text: string }[]).map((item) => (
            <motion.div 
              key={item.title} 
              className="belief-row"
              variants={{
                initial: { opacity: 0, y: 10 },
                whileInView: { opacity: 1, y: 0 }
              }}
            >
              <span className="belief-dot" />
              <div>
                <h4 className="belief-row-title">{item.title}</h4>
                <p className="belief-row-text">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}