"use client";

import { useState } from "react";
import "./sermons.css";

const sermonSeries = [
  {
    id: "identity",
    title: "Identity in Christ",
    description: "Discover who you are in Christ and walk in the authority of the believer.",
    sermons: [
      {
        id: 1,
        type: "video",
        title: "The Authority of the Believer",
        speaker: "Ngaka Brian",
        date: "January 20, 2026",
      },
      {
        id: 2,
        type: "audio",
        title: "Purpose and Calling",
        speaker: "Ngaka Brian",
        date: "December 30, 2025",
      },
      {
        id: 3,
        type: "video",
        title: "Righteousness Consciousness",
        speaker: "Ngaka Brian",
        date: "December 23, 2025",
      },
    ],
  },
  {
    id: "spirit",
    title: "Life in the Spirit",
    description: "Understanding the work of the Holy Spirit in the believer's daily walk.",
    sermons: [
      {
        id: 4,
        type: "audio",
        title: "Walking in the Spirit",
        speaker: "Ngaka Brian",
        date: "January 13, 2026",
      },
      {
        id: 5,
        type: "video",
        title: "Gifts of the Spirit",
        speaker: "Ngaka Brian",
        date: "January 6, 2026",
      },
    ],
  },
  {
    id: "foundation",
    title: "Foundation of Faith",
    description: "Building a solid foundation in the doctrines of the faith.",
    sermons: [
      {
        id: 6,
        type: "video",
        title: "The Doctrine of Grace",
        speaker: "Ngaka Brian",
        date: "February 3, 2026",
      },
      {
        id: 7,
        type: "audio",
        title: "Faith That Works",
        speaker: "Ngaka Brian",
        date: "January 27, 2026",
      },
    ],
  },
  {
    id: "practical",
    title: "Practical Faith",
    description: "Applying the Word of God to everyday life with intention and integrity.",
    sermons: [
      {
        id: 8,
        type: "audio",
        title: "Living Intentionally",
        speaker: "Ngaka Brian",
        date: "December 16, 2025",
      },
      {
        id: 9,
        type: "video",
        title: "Stewardship and Responsibility",
        speaker: "Ngaka Brian",
        date: "February 10, 2026",
      },
    ],
  },
];

// Flatten all sermons for the "All Sermons" view
const allSermons = sermonSeries.flatMap((series) =>
  series.sermons.map((sermon) => ({
    ...sermon,
    series: series.title,
  }))
);

type ViewMode = "all" | "video" | "audio" | "series";

export default function SermonsPage() {
  const [activeFilter, setActiveFilter] = useState<ViewMode>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedSeries, setExpandedSeries] = useState<string | null>(null);

  const filteredSermons = allSermons.filter((sermon) => {
    const matchesType =
      activeFilter === "all" ||
      activeFilter === "series" ||
      sermon.type === activeFilter;
    const matchesSearch =
      sermon.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sermon.speaker.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sermon.series.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="sermons-page">
      {/* Hero Section */}
      <section className="sermons-hero">
        <div className="sermons-hero-overlay"></div>
        <div className="sermons-hero-content">
          <p className="sermons-label">THE WORD OF GOD</p>
          <h1 className="sermons-title">
            <span className="sermons-title-accent">Sermons</span> &amp;
            Teachings
          </h1>
          <p className="sermons-subtitle">
            Be equipped with the Word of God through our video and audio
            messages. Watch, listen, and download sermons by series or
            individually.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="sermons-content">
        <div className="sermons-container">
          {/* Filters */}
          <div className="sermons-filters">
            <div className="filter-tabs">
              <button
                className={`filter-tab ${activeFilter === "all" ? "active" : ""}`}
                onClick={() => setActiveFilter("all")}
              >
                All Sermons
              </button>
              <button
                className={`filter-tab ${activeFilter === "video" ? "active" : ""}`}
                onClick={() => setActiveFilter("video")}
              >
                <svg
                  className="filter-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                Video
              </button>
              <button
                className={`filter-tab ${activeFilter === "audio" ? "active" : ""}`}
                onClick={() => setActiveFilter("audio")}
              >
                <svg
                  className="filter-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                  <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
                </svg>
                Audio
              </button>
              <button
                className={`filter-tab ${activeFilter === "series" ? "active" : ""}`}
                onClick={() => setActiveFilter("series")}
              >
                <svg
                  className="filter-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
                By Series
              </button>
            </div>

            <div className="search-box">
              <svg
                className="search-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <input
                type="text"
                placeholder="Search by title, speaker, or series..."
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Series View */}
          {activeFilter === "series" ? (
            <div className="series-grid">
              {sermonSeries.map((series) => (
                <div
                  key={series.id}
                  className={`series-card ${expandedSeries === series.id ? "expanded" : ""}`}
                >
                  <div
                    className="series-card-header"
                    onClick={() =>
                      setExpandedSeries(
                        expandedSeries === series.id ? null : series.id
                      )
                    }
                  >
                    <div className="series-card-info">
                      <h3 className="series-card-title">{series.title}</h3>
                      <p className="series-card-desc">{series.description}</p>
                      <span className="series-card-count">
                        {series.sermons.length} sermon
                        {series.sermons.length > 1 ? "s" : ""}
                      </span>
                    </div>
                    <div className="series-card-toggle">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <polyline
                          points={
                            expandedSeries === series.id
                              ? "18 15 12 9 6 15"
                              : "6 9 12 15 18 9"
                          }
                        />
                      </svg>
                    </div>
                  </div>
                  {expandedSeries === series.id && (
                    <div className="series-sermons">
                      {series.sermons.map((sermon) => (
                        <div key={sermon.id} className="series-sermon-item">
                          <div className="series-sermon-info">
                            <span
                              className={`series-sermon-type ${sermon.type}`}
                            >
                              {sermon.type === "video" ? (
                                <svg
                                  width="14"
                                  height="14"
                                  viewBox="0 0 24 24"
                                  fill="currentColor"
                                >
                                  <polygon points="5 3 19 12 5 21 5 3" />
                                </svg>
                              ) : (
                                <svg
                                  width="14"
                                  height="14"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                >
                                  <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                                </svg>
                              )}
                              {sermon.type}
                            </span>
                            <h4 className="series-sermon-title">
                              {sermon.title}
                            </h4>
                            <span className="series-sermon-meta">
                              {sermon.speaker} &bull; {sermon.date}
                            </span>
                          </div>
                          <div className="series-sermon-actions">
                            <button className="series-play-btn">
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                              >
                                <polygon points="5 3 19 12 5 21 5 3" />
                              </svg>
                            </button>
                            <button className="series-download-btn">
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                              >
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                <polyline points="7 10 12 15 17 10" />
                                <line x1="12" y1="15" x2="12" y2="3" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            /* Individual Sermons Grid */
            <div className="sermons-grid">
              {filteredSermons.map((sermon) => (
                <div key={sermon.id} className="sermon-card">
                  <div className="sermon-thumbnail">
                    <div className="sermon-thumbnail-bg">
                      <svg
                        width="48"
                        height="48"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="rgba(255,255,255,0.3)"
                        strokeWidth="1"
                      >
                        {sermon.type === "video" ? (
                          <polygon points="5 3 19 12 5 21 5 3" />
                        ) : (
                          <>
                            <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                            <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
                          </>
                        )}
                      </svg>
                    </div>
                    <span className={`media-badge ${sermon.type}`}>
                      {sermon.type.toUpperCase()}
                    </span>
                    <div className="play-overlay">
                      <div
                        className={`play-button ${sermon.type === "audio" ? "audio-play" : ""}`}
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <polygon points="5 3 19 12 5 21 5 3" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="sermon-details">
                    <p className="sermon-category">{sermon.series}</p>
                    <h3 className="sermon-title-text">{sermon.title}</h3>

                    <div className="sermon-meta">
                      <span className="sermon-speaker">
                        <svg
                          className="meta-icon"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                          <circle cx="12" cy="7" r="4" />
                        </svg>
                        {sermon.speaker}
                      </span>
                      <span className="sermon-date">
                        <svg
                          className="meta-icon"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <rect
                            x="3"
                            y="4"
                            width="18"
                            height="18"
                            rx="2"
                            ry="2"
                          />
                          <line x1="16" y1="2" x2="16" y2="6" />
                          <line x1="8" y1="2" x2="8" y2="6" />
                          <line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                        {sermon.date}
                      </span>
                    </div>

                    <button
                      className={`download-btn ${sermon.type === "audio" ? "audio-btn" : ""}`}
                    >
                      <svg
                        className="download-icon"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="7 10 12 15 17 10" />
                        <line x1="12" y1="15" x2="12" y2="3" />
                      </svg>
                      Download
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {filteredSermons.length === 0 && activeFilter !== "series" && (
            <div className="sermons-empty">
              <p>No sermons found matching your search.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
