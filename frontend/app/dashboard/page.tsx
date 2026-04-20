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

const STAT_ITEMS: { key: keyof Stats; label: string }[] = [
  { key: 'sermons', label: 'Sermons' },
  { key: 'sermon_series', label: 'Sermon Series' },
  { key: 'events', label: 'Active Events' },
  { key: 'blog_posts', label: 'Blog Posts' },
  { key: 'testimonies_approved', label: 'Testimonies' },
  { key: 'testimonies_pending', label: 'Pending Testimonies' },
  { key: 'messages_total', label: 'Messages' },
  { key: 'messages_unread', label: 'Unread Messages' },
  { key: 'donations', label: 'Partnerships' },
  { key: 'subscribers', label: 'Active Subscribers' },
];

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiAuthFetch<Stats>('/auth/stats/')
      .then(setStats)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1>Overview</h1>
      </div>
      {loading ? (
        <p className={styles.loading}>Loading stats...</p>
      ) : (
        <div className={styles.statsGrid}>
          {STAT_ITEMS.map((item) => (
            <div key={item.key} className={styles.statCard}>
              <p className={styles.statLabel}>{item.label}</p>
              <p className={styles.statValue}>{stats ? stats[item.key] ?? 0 : 0}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
