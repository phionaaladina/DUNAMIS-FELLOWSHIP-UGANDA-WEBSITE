'use client';
import { useEffect, useState } from 'react';
import { MdVisibility, MdEdit, MdDelete } from 'react-icons/md';
import { apiAuthFetch, apiAuthDelete, apiAuthPatch } from '@/lib/api';
import styles from '../dashboard.module.css';

interface Donation {
  id: number;
  full_name: string;
  email: string;
  phone_number?: string;
  giving_type: string;
  amount: string;
  payment_method: string;
  status: string;
  notes: string;
  created_at: string;
}

export default function DonationsPage() {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewing, setViewing] = useState<Donation | null>(null);
  const [editing, setEditing] = useState<Donation | null>(null);

  function load() {
    apiAuthFetch<Donation[]>('/give/admin/')
      .then(setDonations)
      .catch(console.error)
      .finally(() => setLoading(false));
  }

  useEffect(() => { load(); }, []);

  async function handleDelete(id: number) {
    if (!confirm('Delete this donation record?')) return;
    try {
      await apiAuthDelete(`/give/admin/${id}/`);
      load();
    } catch (e: unknown) {
      alert((e as Error).message);
    }
  }

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    try {
      await apiAuthPatch(`/give/admin/${editing.id}/`, {
        status: editing.status,
        notes: editing.notes,
      });
      setEditing(null);
      load();
    } catch (e: unknown) {
      alert((e as Error).message);
    }
  }

  // Helper to format the amount string (e.g., "UGX 50000")
  function formatAmount(amt: string) {
    if (!amt) return '—';
    if (!isNaN(parseFloat(amt)) && isFinite(Number(amt))) {
      return `GHS ${parseFloat(amt).toLocaleString('en-GH', { minimumFractionDigits: 2 })}`;
    }
    return amt; 
  }

  function getStatusBadge(status: string) {
    const s = status?.toLowerCase();
    if (s === 'received') return styles.green;
    if (s === 'partial') return styles.gold;
    if (s === 'cancelled') return styles.red;
    return styles.blue;
  }

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1>Donations</h1>
        <span className={`${styles.badge} ${styles.green}`} style={{ fontSize: '0.875rem', padding: '0.3rem 0.8rem' }}>
          Records: {donations.length}
        </span>
      </div>

      <div className={styles.table}>
        <div className={styles.tableHeader}>
          <h2>All Records</h2>
        </div>
        <div className={styles.tableWrap}>
          {loading ? (
            <p className={styles.loading}>Loading...</p>
          ) : donations.length === 0 ? (
            <p className={styles.emptyState}>No donations yet.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Giving Type</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {donations.map((d) => (
                  <tr key={d.id}>
                    <td>{d.full_name}</td>
                    <td><span className={`${styles.badge} ${styles.gray}`}>{d.giving_type}</span></td>
                    <td style={{ fontWeight: 700 }}>{formatAmount(d.amount)}</td>
                    <td><span className={`${styles.badge} ${getStatusBadge(d.status)}`}>{d.status}</span></td>
                    <td>{new Date(d.created_at).toLocaleDateString()}</td>
                    <td>
                      <div className={styles.actionBtns}>
                        <button className={`${styles.btnSm} ${styles.btnRead}`} title="View" onClick={() => setViewing(d)}><MdVisibility size={16} /></button>
                        <button className={`${styles.btnSm} ${styles.btnEdit}`} title="Update" onClick={() => setEditing(d)}><MdEdit size={16} /></button>
                        <button className={`${styles.btnSm} ${styles.btnDelete}`} title="Delete" onClick={() => handleDelete(d.id)}><MdDelete size={16} /></button>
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
            <h3>Donation Details</h3>
            <div style={{ display: 'grid', gap: '0.75rem', fontSize: '0.9rem' }}>
              <div><strong>Name:</strong> {viewing.full_name}</div>
              <div><strong>Email:</strong> {viewing.email}</div>
              {viewing.phone_number && <div><strong>Phone:</strong> {viewing.phone_number}</div>}
              <div><strong>Giving Type:</strong> {viewing.giving_type}</div>
              <div><strong>Amount:</strong> {formatAmount(viewing.amount)}</div>
              <div><strong>Method:</strong> {viewing.payment_method}</div>
              <div><strong>Status:</strong> {viewing.status}</div>
              <div><strong>Date:</strong> {new Date(viewing.created_at).toLocaleString()}</div>
              {viewing.notes && <div style={{ borderTop: '1px solid #eee', paddingTop: '0.5rem' }}><strong>Internal Notes:</strong><br/>{viewing.notes}</div>}
            </div>
            <div className={styles.modalFooter}>
              <button className={styles.btnCancel} onClick={() => setViewing(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {editing && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h3>Update Donation Status</h3>
            <form onSubmit={handleUpdate} style={{ display: 'grid', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>Status</label>
                <select 
                  className={styles.input}
                  value={editing.status}
                  onChange={e => setEditing({...editing, status: e.target.value})}
                >
                  <option value="Pending">Pending</option>
                  <option value="Received">Received</option>
                  <option value="Partial">Partial Fulfillment</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>Internal Notes</label>
                <textarea 
                  className={styles.input} 
                  rows={4}
                  value={editing.notes}
                  onChange={e => setEditing({...editing, notes: e.target.value})}
                  placeholder="Record specific payment details or updates..."
                />
              </div>
              <div className={styles.modalFooter}>
                <button type="button" className={styles.btnCancel} onClick={() => setEditing(null)}>Cancel</button>
                <button type="submit" className={styles.btnSubmit}>Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
