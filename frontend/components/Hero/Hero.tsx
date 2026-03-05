// "use client";

// import { useState, useEffect } from "react";
// import Link from "next/link";
// import "./Hero.css";

// const slides = [
//   { image: "/home1.JPG" },
//   { image: "/VisionBearer1.jpeg" },
//   { image: "/eagle1.jpeg" },
//   { image: "/eagle2.jpeg" },
// ];

// export default function Hero() {
//   const [current, setCurrent] = useState(0);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrent((prev) => (prev + 1) % slides.length);
//     }, 4000);
//     return () => clearInterval(timer);
//   }, []);

//   return (
//     <section className="hero">
//       {/* Slideshow Background */}
//       {slides.map((slide, index) => (
//         <div
//           key={index}
//           className={`hero-slide ${index === current ? "active" : ""}`}
//           style={{ backgroundImage: `url('${slide.image}')` }}
//         />
//       ))}

//       <div className="hero-overlay"></div>

//       <div className="hero-content">
//         <p className="hero-label">Welcome to Dunamis Fellowship Arua – Uganda</p>

//         <h1 className="hero-title">
//           The Power of God
//         </h1>

//         <p className="hero-description">
//           A spirit-filled, word-driven ministry raising empowered disciples who
//           walk in God&apos;s power and reflect the glory of Jesus Christ across
//           the nations.
//         </p>

//         <div className="hero-cta">
//           <Link href="/about" className="hero-btn hero-btn-primary">
//             Discover Our Vision
//           </Link>
//           <Link href="/sermons" className="hero-btn hero-btn-secondary">
//             <svg
//               className="play-icon"
//               width="18"
//               height="18"
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="2"
//             >
//               <polygon points="5 3 19 12 5 21 5 3"></polygon>
//             </svg>
//             Watch Sermons
//           </Link>
//         </div>

//         {/* Slide Indicators */}
//         <div className="hero-dots">
//           {slides.map((_, index) => (
//             <button
//               key={index}
//               className={`hero-dot ${index === current ? "active" : ""}`}
//               onClick={() => setCurrent(index)}
//               aria-label={`Go to slide ${index + 1}`}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import "./Hero.css";

const slides = [
  { image: "/home1.JPG",         position: "center center" },
  { image: "/VisionBearer1.jpeg",   position: "center 20%" },   // face visible
  { image: "/eagle1.jpeg",          position: "center center" },
  { image: "/eagle2.jpeg",          position: "center center" },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [key, setKey] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
      setKey((k) => k + 1);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleDotClick = (index: number) => {
    setCurrent(index);
    setKey((k) => k + 1);
  };

  return (
    <section className="hero">
      {/* Slideshow Background */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`hero-slide ${index === current ? "active" : ""}`}
          style={{ backgroundImage: `url('${slide.image}')`, backgroundPosition: slide.position }}
        />
      ))}

      {/* Gradient + shimmer overlay */}
      <div className="hero-overlay" />

      {/* Floating particles */}
      <div className="hero-particles" aria-hidden="true">
        {Array.from({ length: 10 }).map((_, i) => (
          <span key={i} />
        ))}
      </div>

      {/* Main Content */}
      <div className="hero-content">
        <p className="hero-label">
          Welcome to Dunamis Fellowship Arua – Uganda
        </p>

        <h1 className="hero-title">
          The Power <span className="title-highlight">of God</span>
        </h1>

        <div className="hero-divider" />

        <p className="hero-description">
          A spirit-filled, word-driven ministry raising empowered disciples who
          walk in God&apos;s power and reflect the glory of Jesus Christ across
          the nations.
        </p>

        <div className="hero-cta">
          <Link href="/about" className="hero-btn hero-btn-primary">
            Discover Our Vision
          </Link>
          <Link href="/sermons" className="hero-btn hero-btn-secondary">
            <svg
              className="play-icon"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            Watch Sermons
          </Link>
        </div>

        {/* Slide Progress Indicators */}
        <div className="hero-dots">
          {slides.map((_, index) => (
            <button
              key={`${index}-${key}`}
              className={`hero-dot ${index === current ? "active" : ""}`}
              onClick={() => handleDotClick(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="hero-scroll" aria-hidden="true">
        <span>Scroll</span>
        <div className="hero-scroll-line" />
      </div>
    </section>
  );
}