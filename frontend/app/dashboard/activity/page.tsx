'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiAuthFetch } from '@/lib/api';
import { getUser, canViewLogs } from '@/lib/auth';
import styles from '../dashboard.module.css';

interface ActivityLogEntry {
  id: number;
  username: string;
  action: 'create' | 'update' | 'delete' | 'login' | 'failed_login';
  module: string;
  description: string;
  ip_address: string | null;
  user_agent: string;
  created_at: string;
}

const ACTION_BADGE: Record<string, string> = {
  create: styles.green,
  update: styles.blue,
  delete: styles.red,
  login: styles.gold,
  failed_login: styles.red,
};

const ACTION_LABEL: Record<string, string> = {
  failed_login: 'Failed Login',
};

// Trims a full user-agent string down to "Browser on OS" for display.
function summarizeUserAgent(ua: string): string {
  if (!ua) return '—';
  const browser =
    /Edg\//.test(ua) ? 'Edge' :
    /Chrome\//.test(ua) ? 'Chrome' :
    /Firefox\//.test(ua) ? 'Firefox' :
    /Safari\//.test(ua) ? 'Safari' :
    'Unknown browser';
  const os =
    /Windows/.test(ua) ? 'Windows' :
    /Mac OS X/.test(ua) ? 'macOS' :
    /Android/.test(ua) ? 'Android' :
    /iPhone|iPad/.test(ua) ? 'iOS' :
    /Linux/.test(ua) ? 'Linux' :
    'Unknown OS';
  return `${browser} on ${os}`;
}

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
                  <th>IP Address</th>
                  <th>Device</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log) => (
                  <tr key={log.id}>
                    <td style={{ whiteSpace: 'nowrap' }}>{new Date(log.created_at).toLocaleString()}</td>
                    <td>{log.username}</td>
                    <td>
                      <span className={`${styles.badge} ${ACTION_BADGE[log.action] || ''}`}>
                        {ACTION_LABEL[log.action] || log.action}
                      </span>
                    </td>
                    <td>{log.module}</td>
                    <td>{log.description}</td>
                    <td style={{ fontFamily: 'monospace', whiteSpace: 'nowrap' }}>{log.ip_address || '—'}</td>
                    <td title={log.user_agent} style={{ whiteSpace: 'nowrap' }}>{summarizeUserAgent(log.user_agent)}</td>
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
