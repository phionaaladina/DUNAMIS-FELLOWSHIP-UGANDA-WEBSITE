'use client';
import { useEffect, useState } from 'react';
import { MdVisibility, MdMarkEmailRead, MdDelete } from 'react-icons/md';
import { apiAuthFetch, apiAuthPatch, apiAuthDelete } from '@/lib/api';
import styles from '../dashboard.module.css';

interface Message {
  id: number;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewing, setViewing] = useState<Message | null>(null);

  function load() {
    apiAuthFetch<Message[]>('/contact/admin/')
      .then(setMessages)
      .catch(console.error)
      .finally(() => setLoading(false));
  }

  useEffect(() => { load(); }, []);

  async function markRead(m: Message) {
    try {
      await apiAuthPatch(`/contact/admin/${m.id}/read/`, {});
      load();
    } catch (e: unknown) {
      alert((e as Error).message);
    }
  }

  async function handleView(m: Message) {
    setViewing(m);
    if (!m.is_read) {
      try {
        await apiAuthPatch(`/contact/admin/${m.id}/read/`, {});
        load();
      } catch {}
    }
  }

  async function handleDelete(id: number) {
    if (!confirm('Delete this message?')) return;
    try {
      await apiAuthDelete(`/contact/admin/${id}/`);
      load();
    } catch (e: unknown) {
      alert((e as Error).message);
    }
  }

  const unread = messages.filter((m) => !m.is_read).length;

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1>Contact Messages</h1>
        {unread > 0 && <span className={`${styles.badge} ${styles.red}`}>{unread} Unread</span>}
      </div>

      <div className={styles.table}>
        <div className={styles.tableHeader}>
          <h2>All Messages ({messages.length})</h2>
        </div>
        <div className={styles.tableWrap}>
          {loading ? (
            <p className={styles.loading}>Loading...</p>
          ) : messages.length === 0 ? (
            <p className={styles.emptyState}>No messages yet.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Subject</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {messages.map((m) => (
                  <tr key={m.id} style={{ fontWeight: m.is_read ? 400 : 700 }}>
                    <td>{m.name}</td>
                    <td>{m.email}</td>
                    <td>{m.subject}</td>
                    <td>
                      <span className={`${styles.badge} ${m.is_read ? styles.green : styles.yellow}`}>
                        {m.is_read ? 'Read' : 'Unread'}
                      </span>
                    </td>
                    <td>{new Date(m.created_at).toLocaleDateString()}</td>
                    <td>
                      <div className={styles.actionBtns}>
                        <button className={`${styles.btnSm} ${styles.btnRead}`} title="View" onClick={() => handleView(m)}><MdVisibility size={16} /></button>
                        {!m.is_read && (
                          <button className={`${styles.btnSm} ${styles.btnApprove}`} title="Mark as Read" onClick={() => markRead(m)}><MdMarkEmailRead size={16} /></button>
                        )}
                        <button className={`${styles.btnSm} ${styles.btnDelete}`} title="Delete" onClick={() => handleDelete(m.id)}><MdDelete size={16} /></button>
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
            <h3>Message from {viewing.name}</h3>
            <p style={{ color: '#666', fontSize: '0.875rem', marginTop: 0, marginBottom: '0.25rem' }}>
              {viewing.email}{viewing.phone ? ` · ${viewing.phone}` : ''}
            </p>
            <p style={{ fontSize: '0.8rem', color: '#999', marginTop: 0, marginBottom: '1rem' }}>
              {new Date(viewing.created_at).toLocaleString()}
            </p>
            <p style={{ fontWeight: 700, marginBottom: '0.5rem' }}>{viewing.subject}</p>
            <p style={{ lineHeight: 1.7, color: '#333' }}>{viewing.message}</p>
            <div className={styles.modalFooter}>
              <button className={styles.btnCancel} onClick={() => setViewing(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
