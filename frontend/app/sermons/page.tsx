"use client";

import { useState, useEffect, useRef } from "react";
import "./sermons.css";
import { apiFetch, API_BASE } from "@/lib/api";
import { trackEvent } from "@/lib/analytics";

interface Sermon {
  id: number;
  series: number | null;
  series_title: string | null;
  type: "video" | "audio";
  title: string;
  speaker: string;
  date: string;
  image: string;
  media_url: string;
  media_file: string | null;
  file_url: string | null;
}

interface SermonSeries {
  id: number;
  title: string;
  description: string;
  order: number;
  sermons: Sermon[];
}

type ViewMode = "video" | "audio" | "series";

function getYouTubeVideoId(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s?]+)/);
  return match ? match[1] : null;
}

function getYouTubeEmbedUrl(url: string): string | null {
  const id = getYouTubeVideoId(url);
  if (id) return `https://www.youtube.com/embed/${id}?autoplay=1`;
  if (url.includes("youtube.com/embed/")) return url;
  return null;
}

function getThumbnail(sermon: Sermon): string | null {
  if (sermon.image) return sermon.image;
  if (sermon.type === "video" && sermon.media_url) {
    const id = getYouTubeVideoId(sermon.media_url);
    if (id) return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
  }
  return null;
}

function formatTimeAgo(d: string, now: number): string {
  const days = Math.floor((now - new Date(d).getTime()) / 86400000);
  if (days <= 0) return "Today";
  if (days === 1) return "1 day ago";
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} month${months > 1 ? "s" : ""} ago`;
  const years = Math.floor(months / 12);
  return `${years} year${years > 1 ? "s" : ""} ago`;
}

function getPlayUrl(sermon: Sermon): string | null {
  if (sermon.type === "audio") return sermon.file_url || sermon.media_url || null;
  return sermon.media_url || sermon.file_url || null;
}

function getDownloadUrl(sermon: Sermon): string | null {
  if (sermon.file_url) return `${API_BASE}/sermons/${sermon.id}/download/`;
  return null;
}

export default function SermonsPage() {
  const [sermonSeries, setSermonSeries] = useState<SermonSeries[]>([]);
  const [allSermons, setAllSermons] = useState<(Sermon & { series_name: string; time_ago: string })[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<ViewMode>("video");
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedSeries, setExpandedSeries] = useState<number | null>(null);
  const [activeSermon, setActiveSermon] = useState<(Sermon & { series_name: string }) | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    Promise.all([
      apiFetch<SermonSeries[]>("/sermons/series/"),
      apiFetch<Sermon[]>("/sermons/"),
    ])
      .then(([seriesData, sermonsData]) => {
        setSermonSeries(seriesData);
        const now = Date.now();
        setAllSermons(sermonsData.map((sermon) => ({
          ...sermon,
          series_name: sermon.series_title || "",
          time_ago: formatTimeAgo(sermon.date, now),
        })));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filteredSermons = allSermons.filter((sermon) => {
    const matchesType = activeFilter === "series" || sermon.type === activeFilter;
    const matchesSearch =
      sermon.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sermon.speaker.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sermon.series_name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesSearch;
  });

  const fmtDate = (d: string) =>
    new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  function openPlayer(sermon: Sermon & { series_name: string }) {
    trackEvent("view_sermon", {
      sermon_id: sermon.id,
      sermon_title: sermon.title,
      media_type: sermon.type,
    });
    setActiveSermon(sermon);
  }

  function closePlayer() {
    setActiveSermon(null);
  }

  function renderPlayer(sermon: Sermon) {
    const url = getPlayUrl(sermon);
    if (!url) return <p className="player-no-media">No media available for this sermon.</p>;

    if (sermon.type === "video") {
      const embedUrl = getYouTubeEmbedUrl(url);
      if (embedUrl) {
        return (
          <iframe
            className="player-iframe"
            src={embedUrl}
            title={sermon.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        );
      }
      return <video className="player-video" src={url} controls autoPlay />;
    }

    return <audio ref={audioRef} className="player-audio" src={url} controls autoPlay />;
  }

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
              {(["video", "audio", "series"] as ViewMode[]).map((f) => (
                <button key={f} className={`filter-tab ${activeFilter === f ? "active" : ""}`} onClick={() => setActiveFilter(f)}>
                  {f === "series" ? "By Series" : f.charAt(0).toUpperCase() + f.slice(1)}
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
                            <button className="series-play-btn" onClick={() => openPlayer({ ...sermon, series_name: series.title })}>
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                            </button>
                            {sermon.type === "audio" && sermon.file_url && (
                              <a
                                href={`${API_BASE}/sermons/${sermon.id}/download/`}
                                className="series-download-btn"
                                title="Download"
                                onClick={() => trackEvent("file_download", {
                                  file_name: sermon.title,
                                  file_type: sermon.type,
                                  sermon_id: sermon.id,
                                })}
                              >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                                </svg>
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : !loading && activeFilter === "audio" ? (
            <div className="podcast-list">
              {filteredSermons.map((sermon) => (
                <div key={sermon.id} className="podcast-item" onClick={() => openPlayer(sermon)}>
                  <div className="podcast-item-main">
                    <span className="podcast-item-date">{sermon.time_ago}</span>
                    <h3 className="podcast-item-title">{sermon.title}</h3>
                    <p className="podcast-item-sub">
                      {sermon.speaker}{sermon.series_name ? ` • ${sermon.series_name}` : ""}
                    </p>
                    <div className="podcast-item-row">
                      <button
                        className="podcast-play-pill"
                        onClick={(e) => { e.stopPropagation(); openPlayer(sermon); }}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                        Listen Now
                      </button>
                    </div>
                  </div>
                  {sermon.file_url && (
                    <a
                      href={`${API_BASE}/sermons/${sermon.id}/download/`}
                      className="podcast-download-btn"
                      title="Download"
                      onClick={(e) => {
                        e.stopPropagation();
                        trackEvent("file_download", {
                          file_name: sermon.title,
                          file_type: sermon.type,
                          sermon_id: sermon.id,
                        });
                      }}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                      </svg>
                    </a>
                  )}
                </div>
              ))}
              {filteredSermons.length === 0 && <div className="sermons-empty"><p>No sermons found.</p></div>}
            </div>
          ) : !loading && (
            <div className="sermons-grid">
              {filteredSermons.map((sermon) => (
                <div key={sermon.id} className="sermon-card">
                  <div className="sermon-thumbnail" onClick={() => openPlayer(sermon)} style={{ cursor: "pointer" }}>
                    <div className="sermon-thumbnail-bg">
                      {getThumbnail(sermon)
                        ? <img src={getThumbnail(sermon)!} alt={sermon.title} className="sermon-thumb-img" />
                        : <div className="sermon-thumb-placeholder">
                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5"><rect x="2" y="7" width="15" height="10" rx="1"/><path d="m17 8 5-2v12l-5-2"/></svg>
                          </div>
                      }
                      <div className="sermon-thumb-overlay"></div>
                    </div>
                    <span className={`media-badge ${sermon.type}`}>{sermon.type.toUpperCase()}</span>
                    <div className="play-overlay">
                      <div className="play-button">
                        <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                      </div>
                    </div>
                  </div>
                  <div className="sermon-details">
                    {sermon.series_name && <p className="sermon-category">{sermon.series_name}</p>}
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
                    <button className="download-btn" onClick={() => openPlayer(sermon)}>
                      <svg viewBox="0 0 24 24" fill="currentColor" className="download-icon" style={{ width: "1.125rem", height: "1.125rem" }}>
                        <polygon points="5 3 19 12 5 21 5 3" />
                      </svg>
                      Watch Now
                    </button>
                  </div>
                </div>
              ))}
              {filteredSermons.length === 0 && <div className="sermons-empty"><p>No sermons found.</p></div>}
            </div>
          )}
        </div>
      </section>

      {/* Media Player Modal */}
      {activeSermon && (
        <div className="player-modal-overlay" onClick={closePlayer}>
          <div className="player-modal" onClick={(e) => e.stopPropagation()}>
            <button className="player-close" onClick={closePlayer} aria-label="Close">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <div className="player-header">
              <span className={`player-type-badge ${activeSermon.type}`}>{activeSermon.type.toUpperCase()}</span>
              <h2 className="player-title">{activeSermon.title}</h2>
              <p className="player-meta">
                {activeSermon.speaker} &bull; {fmtDate(activeSermon.date)}
                {activeSermon.series_name && <> &bull; {activeSermon.series_name}</>}
              </p>
            </div>
            <div className="player-wrapper">
              {renderPlayer(activeSermon)}
            </div>
            {getDownloadUrl(activeSermon) && (
              <div className="player-footer">
                <a
                  href={getDownloadUrl(activeSermon)!}
                  className="player-download-btn"
                  onClick={() => trackEvent("file_download", {
                    file_name: activeSermon.title,
                    file_type: activeSermon.type,
                    sermon_id: activeSermon.id,
                  })}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  {activeSermon.type === "audio" ? "Download Audio" : "Download Video"}
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
