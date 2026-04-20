'use client';
import { useEffect, useState } from 'react';
import { MdVisibility, MdDelete } from 'react-icons/md';
import { apiAuthFetch, apiAuthDelete } from '@/lib/api';
import styles from '../dashboard.module.css';

interface Donation {
  id: number;
  full_name: string;
  email: string;
  phone_number?: string;
  giving_type: string;
  amount: string;
  payment_method: string;
  created_at: string;
}

export default function DonationsPage() {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewing, setViewing] = useState<Donation | null>(null);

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

  const total = donations.reduce((sum, d) => sum + parseFloat(d.amount || '0'), 0);

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1>Donations</h1>
        <span className={`${styles.badge} ${styles.green}`} style={{ fontSize: '0.875rem', padding: '0.3rem 0.8rem' }}>
          Total: GHS {total.toLocaleString('en-GH', { minimumFractionDigits: 2 })}
        </span>
      </div>

      <div className={styles.table}>
        <div className={styles.tableHeader}>
          <h2>All Records ({donations.length})</h2>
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
                  <th>Email</th>
                  <th>Giving Type</th>
                  <th>Amount</th>
                  <th>Method</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {donations.map((d) => (
                  <tr key={d.id}>
                    <td>{d.full_name}</td>
                    <td>{d.email}</td>
                    <td><span className={`${styles.badge} ${styles.gold}`}>{d.giving_type}</span></td>
                    <td style={{ fontWeight: 700 }}>GHS {parseFloat(d.amount).toLocaleString('en-GH', { minimumFractionDigits: 2 })}</td>
                    <td>{d.payment_method}</td>
                    <td>{new Date(d.created_at).toLocaleDateString()}</td>
                    <td>
                      <div className={styles.actionBtns}>
                        <button className={`${styles.btnSm} ${styles.btnRead}`} title="View" onClick={() => setViewing(d)}><MdVisibility size={16} /></button>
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
              <div><strong>Amount:</strong> GHS {parseFloat(viewing.amount).toLocaleString('en-GH', { minimumFractionDigits: 2 })}</div>
              <div><strong>Payment Method:</strong> {viewing.payment_method}</div>
              <div><strong>Date:</strong> {new Date(viewing.created_at).toLocaleString()}</div>
            </div>
            <div className={styles.modalFooter}>
              <button className={styles.btnCancel} onClick={() => setViewing(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
