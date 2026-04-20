'use client';
import { useEffect, useState } from 'react';
import { MdPersonRemove } from 'react-icons/md';
import { apiAuthFetch, apiAuthDelete } from '@/lib/api';
import styles from '../dashboard.module.css';

interface Subscriber {
  id: number;
  email: string;
  is_active: boolean;
  subscribed_at: string;
}

export default function SubscribersPage() {
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [loading, setLoading] = useState(true);

  function load() {
    apiAuthFetch<Subscriber[]>('/subscribe/admin/')
      .then(setSubscribers)
      .catch(console.error)
      .finally(() => setLoading(false));
  }

  useEffect(() => { load(); }, []);

  async function handleDelete(id: number) {
    if (!confirm('Remove this subscriber?')) return;
    try {
      await apiAuthDelete(`/subscribe/admin/${id}/`);
      load();
    } catch (e: unknown) {
      alert((e as Error).message);
    }
  }

  const active = subscribers.filter((s) => s.is_active).length;

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1>Subscribers</h1>
        <span className={`${styles.badge} ${styles.green}`} style={{ fontSize: '0.875rem', padding: '0.3rem 0.8rem' }}>
          {active} Active
        </span>
      </div>

      <div className={styles.table}>
        <div className={styles.tableHeader}>
          <h2>All Subscribers ({subscribers.length})</h2>
        </div>
        <div className={styles.tableWrap}>
          {loading ? (
            <p className={styles.loading}>Loading...</p>
          ) : subscribers.length === 0 ? (
            <p className={styles.emptyState}>No subscribers yet.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th>Subscribed</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {subscribers.map((s, i) => (
                  <tr key={s.id}>
                    <td style={{ color: '#999' }}>{i + 1}</td>
                    <td>{s.email}</td>
                    <td>
                      <span className={`${styles.badge} ${s.is_active ? styles.green : styles.red}`}>
                        {s.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td>{new Date(s.subscribed_at).toLocaleDateString()}</td>
                    <td>
                      <button className={`${styles.btnSm} ${styles.btnDelete}`} title="Remove" onClick={() => handleDelete(s.id)}><MdPersonRemove size={16} /></button>
                    </td>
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
