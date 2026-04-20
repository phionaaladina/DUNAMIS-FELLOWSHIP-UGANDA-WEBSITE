"use client";

import { useState, useEffect } from "react";
import "./sermons.css";
import { apiFetch } from "@/lib/api";

interface Sermon {
  id: number;
  series: number;
  series_title: string;
  type: "video" | "audio";
  title: string;
  speaker: string;
  date: string;
  image: string;
  media_url: string;
}

interface SermonSeries {
  id: number;
  title: string;
  description: string;
  order: number;
  sermons: Sermon[];
}

type ViewMode = "all" | "video" | "audio" | "series";

export default function SermonsPage() {
  const [sermonSeries, setSermonSeries] = useState<SermonSeries[]>([]);
  const [allSermons, setAllSermons] = useState<(Sermon & { series_name: string })[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<ViewMode>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedSeries, setExpandedSeries] = useState<number | null>(null);

  useEffect(() => {
    apiFetch<SermonSeries[]>("/sermons/series/")
      .then((data) => {
        setSermonSeries(data);
        setAllSermons(data.flatMap((s) => s.sermons.map((sermon) => ({ ...sermon, series_name: s.title }))));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filteredSermons = allSermons.filter((sermon) => {
    const matchesType = activeFilter === "all" || activeFilter === "series" || sermon.type === activeFilter;
    const matchesSearch =
      sermon.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sermon.speaker.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sermon.series_name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesSearch;
  });

  const fmtDate = (d: string) =>
    new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  return (
    <div className="sermons-page">
      <section className="sermons-hero">
        <div className="sermons-hero-overlay"></div>
        <div className="sermons-hero-content">
          <h1 className="sermons-title">Sermons &amp; Teachings</h1>
          <p className="sermons-subtitle">Watch and listen to life-changing messages and sound doctrine.</p>
        </div>
      </section>

      <section className="sermons-content">
        <div className="sermons-container">
          <div className="sermons-filters">
            <div className="filter-tabs">
              {(["all", "video", "audio", "series"] as ViewMode[]).map((f) => (
                <button key={f} className={`filter-tab ${activeFilter === f ? "active" : ""}`} onClick={() => setActiveFilter(f)}>
                  {f === "all" ? "All Sermons" : f === "series" ? "By Series" : f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
            <div className="search-box">
              <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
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

          {loading && <div className="sermons-empty"><p>Loading sermons...</p></div>}

          {!loading && activeFilter === "series" ? (
            <div className="series-grid">
              {sermonSeries.map((series) => (
                <div key={series.id} className={`series-card ${expandedSeries === series.id ? "expanded" : ""}`}>
                  <div className="series-card-header" onClick={() => setExpandedSeries(expandedSeries === series.id ? null : series.id)}>
                    <div className="series-card-info">
                      <h3 className="series-card-title">{series.title}</h3>
                      <p className="series-card-desc">{series.description}</p>
                      <span className="series-card-count">{series.sermons.length} sermon{series.sermons.length !== 1 ? "s" : ""}</span>
                    </div>
                    <div className="series-card-toggle">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points={expandedSeries === series.id ? "18 15 12 9 6 15" : "6 9 12 15 18 9"} />
                      </svg>
                    </div>
                  </div>
                  {expandedSeries === series.id && (
                    <div className="series-sermons">
                      {series.sermons.map((sermon) => (
                        <div key={sermon.id} className="series-sermon-item">
                          <div className="series-sermon-info">
                            <span className={`series-sermon-type ${sermon.type}`}>{sermon.type}</span>
                            <h4 className="series-sermon-title">{sermon.title}</h4>
                            <span className="series-sermon-meta">{sermon.speaker} &bull; {fmtDate(sermon.date)}</span>
                          </div>
                          <div className="series-sermon-actions">
                            <button className="series-play-btn">
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                            </button>
                            <button className="series-download-btn">
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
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
          ) : !loading && (
            <div className="sermons-grid">
              {filteredSermons.map((sermon) => (
                <div key={sermon.id} className="sermon-card">
                  <div className="sermon-thumbnail">
                    <div className="sermon-thumbnail-bg">
                      <img src={sermon.image} alt={sermon.title} className="sermon-thumb-img" />
                      <div className="sermon-thumb-overlay"></div>
                    </div>
                    <span className={`media-badge ${sermon.type}`}>{sermon.type.toUpperCase()}</span>
                    <div className="play-overlay">
                      <div className={`play-button ${sermon.type === "audio" ? "audio-play" : ""}`}>
                        <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                      </div>
                    </div>
                  </div>
                  <div className="sermon-details">
                    <p className="sermon-category">{sermon.series_name}</p>
                    <h3 className="sermon-title-text">{sermon.title}</h3>
                    <div className="sermon-meta">
                      <span className="sermon-speaker">
                        <svg className="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                        </svg>
                        {sermon.speaker}
                      </span>
                      <span className="sermon-date">
                        <svg className="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                        {fmtDate(sermon.date)}
                      </span>
                    </div>
                    <button className={`download-btn ${sermon.type === "audio" ? "audio-btn" : ""}`}>
                      <svg className="download-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                      </svg>
                      Download
                    </button>
                  </div>
                </div>
              ))}
              {filteredSermons.length === 0 && <div className="sermons-empty"><p>No sermons found.</p></div>}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
