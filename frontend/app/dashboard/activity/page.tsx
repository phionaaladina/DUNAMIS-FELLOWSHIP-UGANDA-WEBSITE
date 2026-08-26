'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiAuthFetch } from '@/lib/api';
import { getUser, canViewLogs } from '@/lib/auth';
import styles from '../dashboard.module.css';

interface ActivityLogEntry {
  id: number;
  username: string;
  action: 'create' | 'update' | 'delete' | 'login';
  module: string;
  description: string;
  ip_address: string | null;
  created_at: string;
}

const ACTION_BADGE: Record<string, string> = {
  create: styles.green,
  update: styles.blue,
  delete: styles.red,
  login: styles.gold,
};

export default function ActivityLogPage() {
  const router = useRouter();
  const [logs, setLogs] = useState<ActivityLogEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const u = getUser();
    if (!canViewLogs(u)) {
      router.push('/dashboard');
      return;
    }
    apiAuthFetch<ActivityLogEntry[]>('/auth/activity-logs/')
      .then(setLogs)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [router]);

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1>Activity Log</h1>
      </div>

      <div className={styles.table}>
        <div className={styles.tableHeader}>
          <h2>Recent Activity ({logs.length})</h2>
        </div>
        <div className={styles.tableWrap}>
          {loading ? (
            <p className={styles.loading}>Loading...</p>
          ) : logs.length === 0 ? (
            <p className={styles.emptyState}>No activity recorded yet.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Time</th>
                  <th>User</th>
                  <th>Action</th>
                  <th>Module</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log) => (
                  <tr key={log.id}>
                    <td style={{ whiteSpace: 'nowrap' }}>{new Date(log.created_at).toLocaleString()}</td>
                    <td>{log.username}</td>
                    <td>
                      <span className={`${styles.badge} ${ACTION_BADGE[log.action] || ''}`}>{log.action}</span>
                    </td>
                    <td>{log.module}</td>
                    <td>{log.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
