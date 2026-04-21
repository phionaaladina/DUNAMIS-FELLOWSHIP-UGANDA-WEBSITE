'use client';
import { useEffect, useState } from 'react';
import { apiAuthFetch } from '@/lib/api';
import styles from './dashboard.module.css';

interface Stats {
  sermons: number;
  sermon_series: number;
  events: number;
  blog_posts: number;
  testimonies_pending: number;
  testimonies_approved: number;
  messages_total: number;
  messages_unread: number;
  donations: number;
  subscribers: number;
}

interface StatCardProps {
  label: string;
  value: number;
  highlight?: boolean;
}

function StatCard({ label, value, highlight }: StatCardProps) {
  return (
    <div className={styles.statCardV2}>
      <div className={styles.statCardBody}>
        <p className={styles.statLabelV2}>{label}</p>
        <div className={styles.statBadgeV2}>
          <p className={styles.statValueV2} style={highlight ? { color: '#ef4444' } : undefined}>
            {value}
          </p>
        </div>
      </div>
    </div>
  );
}

const ICONS = {
  sermons: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M15 10l4.553-2.069A1 1 0 0121 8.82v6.36a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z"/></svg>,
  series: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>,
  events: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>,
  blog: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>,
  testimonies: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>,
  pending: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>,
  messages: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>,
  unread: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>,
  donations: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>,
  subscribers: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>,
};

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiAuthFetch<Stats>('/auth/stats/')
      .then(setStats)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div>
      {/* Welcome Banner */}
      <div className={styles.welcomeBanner}>
        <div>
          <h1 className={styles.welcomeTitle}>{greeting()}, Admin 👋</h1>
          <p className={styles.welcomeDate}>{today}</p>
        </div>
        <div className={styles.welcomeBadge}>Dunamis CMS</div>
      </div>

      {loading ? (
        <p className={styles.loading}>Loading stats...</p>
      ) : (
        <>
          {/* Content */}
          <p className={styles.sectionLabel}>Content</p>
          <div className={styles.statsGridV2}>
            <StatCard label="Sermons" value={stats?.sermons ?? 0} />
            <StatCard label="Sermon Series" value={stats?.sermon_series ?? 0} />
            <StatCard label="Active Events" value={stats?.events ?? 0} />
            <StatCard label="Blog Posts" value={stats?.blog_posts ?? 0} />
          </div>

          {/* Engagement */}
          <p className={styles.sectionLabel}>Engagement</p>
          <div className={styles.statsGridV2}>
            <StatCard label="Testimonies" value={stats?.testimonies_approved ?? 0} />
            <StatCard label="Pending Review" value={stats?.testimonies_pending ?? 0} highlight={!!stats?.testimonies_pending} />
            <StatCard label="Messages" value={stats?.messages_total ?? 0} />
            <StatCard label="Unread Messages" value={stats?.messages_unread ?? 0} highlight={!!stats?.messages_unread} />
          </div>

          {/* Growth */}
          <p className={styles.sectionLabel}>Growth</p>
          <div className={styles.statsGridV2}>
            <StatCard label="Partnerships" value={stats?.donations ?? 0} />
            <StatCard label="Subscribers" value={stats?.subscribers ?? 0} />
          </div>
        </>
      )}
    </div>
  );
}
