'use client';
import { useEffect, useState } from 'react';
import { MdVisibility, MdCheckCircle, MdCancel, MdDelete } from 'react-icons/md';
import { apiAuthFetch, apiAuthPatch, apiAuthDelete } from '@/lib/api';
import styles from '../dashboard.module.css';

interface Testimony {
  id: number;
  name: string;
  title: string;
  text: string;
  category: string;
  date: string;
  is_approved: boolean;
  created_at: string;
}

export default function TestimoniesPage() {
  const [testimonies, setTestimonies] = useState<Testimony[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewing, setViewing] = useState<Testimony | null>(null);

  function load() {
    apiAuthFetch<Testimony[]>('/testimonies/admin/')
      .then(setTestimonies)
      .catch(console.error)
      .finally(() => setLoading(false));
  }

  useEffect(() => { load(); }, []);

  async function toggleApprove(t: Testimony) {
    try {
      await apiAuthPatch(`/testimonies/admin/${t.id}/approve/`, {});
      load();
    } catch (e: unknown) {
      alert((e as Error).message);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm('Delete this testimony?')) return;
    try {
      await apiAuthDelete(`/testimonies/admin/${id}/`);
      load();
    } catch (e: unknown) {
      alert((e as Error).message);
    }
  }

  const pending = testimonies.filter((t) => !t.is_approved);
  const approved = testimonies.filter((t) => t.is_approved);

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1>Testimonies</h1>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <span className={`${styles.badge} ${styles.yellow}`}>{pending.length} Pending</span>
          <span className={`${styles.badge} ${styles.green}`}>{approved.length} Approved</span>
        </div>
      </div>

      <div className={styles.table}>
        <div className={styles.tableHeader}>
          <h2>All Testimonies ({testimonies.length})</h2>
        </div>
        <div className={styles.tableWrap}>
          {loading ? (
            <p className={styles.loading}>Loading...</p>
          ) : testimonies.length === 0 ? (
            <p className={styles.emptyState}>No testimonies yet.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {testimonies.map((t) => (
                  <tr key={t.id}>
                    <td>{t.name}</td>
                    <td style={{ maxWidth: 200 }}>
                      <span style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {t.title}
                      </span>
                    </td>
                    <td><span className={`${styles.badge} ${styles.blue}`}>{t.category}</span></td>
                    <td>
                      <span className={`${styles.badge} ${t.is_approved ? styles.green : styles.yellow}`}>
                        {t.is_approved ? 'Approved' : 'Pending'}
                      </span>
                    </td>
                    <td>{t.date}</td>
                    <td>
                      <div className={styles.actionBtns}>
                        <button className={`${styles.btnSm} ${styles.btnRead}`} title="View" onClick={() => setViewing(t)}><MdVisibility size={16} /></button>
                        <button
                          className={`${styles.btnSm} ${t.is_approved ? styles.btnRevoke : styles.btnApprove}`}
                          title={t.is_approved ? 'Revoke' : 'Approve'}
                          onClick={() => toggleApprove(t)}
                        >
                          {t.is_approved ? <MdCancel size={16} /> : <MdCheckCircle size={16} />}
                        </button>
                        <button className={`${styles.btnSm} ${styles.btnDelete}`} title="Delete" onClick={() => handleDelete(t.id)}><MdDelete size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {viewing && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h3>{viewing.title}</h3>
            <p style={{ color: '#666', fontSize: '0.875rem', marginTop: 0, marginBottom: '0.25rem' }}>
              By {viewing.name} · {viewing.category}
            </p>
            <p style={{ fontSize: '0.8rem', color: '#999', marginTop: 0, marginBottom: '1rem' }}>
              {viewing.date}
            </p>
            <p style={{ lineHeight: 1.7, color: '#333' }}>{viewing.text}</p>
            <div className={styles.modalFooter}>
              <button className={styles.btnCancel} onClick={() => setViewing(null)}>Close</button>
              <button className={styles.btnSave} onClick={() => { toggleApprove(viewing); setViewing(null); }}>
                {viewing.is_approved ? 'Revoke Approval' : 'Approve'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
