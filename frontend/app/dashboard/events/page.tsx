'use client';
import { useEffect, useState } from 'react';
import { MdVisibility, MdEdit, MdDelete } from 'react-icons/md';
import { apiAuthFetch, apiAuthPost, apiAuthPut, apiAuthDelete } from '@/lib/api';
import styles from '../dashboard.module.css';

interface Event {
  id: number;
  title: string;
  type: string;
  type_label: string;
  date_text: string;
  time_text: string;
  location: string;
  description?: string;
  countdown_datetime?: string;
  is_featured: boolean;
  is_active?: boolean;
}

const EMPTY: Partial<Event> = {
  title: '', type: 'weekly', type_label: '', date_text: '', time_text: '',
  location: '', description: '', countdown_datetime: '', is_featured: false, is_active: true,
};

const EVENT_TYPES = [
  { value: 'weekly', label: 'Weekly' },
  { value: 'special', label: 'Special' },
  { value: 'conference', label: 'Conference' },
  { value: 'retreat', label: 'Retreat' },
];

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [viewModal, setViewModal] = useState<Event | null>(null);
  const [form, setForm] = useState<Partial<Event>>(EMPTY);
  const [saving, setSaving] = useState(false);

  function load() {
    apiAuthFetch<Event[]>('/events/admin/')
      .then(setEvents)
      .catch(console.error)
      .finally(() => setLoading(false));
  }

  useEffect(() => { load(); }, []);

  function openAdd() { setForm(EMPTY); setModal(true); }
  function openEdit(e: Event) { setForm(e); setModal(true); }

  async function handleSave() {
    setSaving(true);
    try {
      if ((form as Event).id) {
        await apiAuthPut(`/events/admin/${(form as Event).id}/`, form);
      } else {
        await apiAuthPost('/events/admin/', form);
      }
      setModal(false);
      load();
    } catch (e: unknown) {
      alert((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm('Delete this event?')) return;
    try {
      await apiAuthDelete(`/events/admin/${id}/`);
      load();
    } catch (e: unknown) {
      alert((e as Error).message);
    }
  }

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1>Events</h1>
        <button className={styles.addBtn} onClick={openAdd}>+ Add Event</button>
      </div>

      <div className={styles.table}>
        <div className={styles.tableHeader}>
          <h2>All Events ({events.length})</h2>
        </div>
        <div className={styles.tableWrap}>
          {loading ? (
            <p className={styles.loading}>Loading...</p>
          ) : events.length === 0 ? (
            <p className={styles.emptyState}>No events yet.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Type</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Location</th>
                  <th>Featured</th>
                  <th style={{ width: 110 }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.map((ev) => (
                  <tr key={ev.id}>
                    <td>{ev.title}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>{ev.type_label || ev.type}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>{ev.date_text}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>{ev.time_text}</td>
                    <td style={{ maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={ev.location}>{ev.location}</td>
                    <td><span className={`${styles.badge} ${ev.is_featured ? styles.gold : styles.red}`}>{ev.is_featured ? 'Yes' : 'No'}</span></td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <div className={styles.actionBtns}>
                        <button className={`${styles.btnSm} ${styles.btnRead}`} title="View" onClick={() => setViewModal(ev)}><MdVisibility size={16} /></button>
                        <button className={`${styles.btnSm} ${styles.btnEdit}`} title="Edit" onClick={() => openEdit(ev)}><MdEdit size={16} /></button>
                        <button className={`${styles.btnSm} ${styles.btnDelete}`} title="Delete" onClick={() => handleDelete(ev.id)}><MdDelete size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* View Modal */}
      {viewModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h3>{viewModal.title}</h3>
            <div style={{ display: 'grid', gap: '0.625rem', fontSize: '0.9rem', marginBottom: '1rem' }}>
              <div><strong>Type:</strong> {viewModal.type_label || viewModal.type}</div>
              <div><strong>Date:</strong> {viewModal.date_text}</div>
              <div><strong>Time:</strong> {viewModal.time_text}</div>
              <div><strong>Location:</strong> {viewModal.location}</div>
              <div><strong>Featured:</strong> {viewModal.is_featured ? 'Yes' : 'No'}</div>
              {viewModal.description && <div><strong>Description:</strong><br /><span style={{ color: '#555' }}>{viewModal.description}</span></div>}
              {viewModal.countdown_datetime && <div><strong>Countdown:</strong> {new Date(viewModal.countdown_datetime).toLocaleString()}</div>}
            </div>
            <div className={styles.modalFooter}>
              <button className={styles.btnCancel} onClick={() => setViewModal(null)}>Close</button>
              <button className={styles.btnSave} onClick={() => { setViewModal(null); openEdit(viewModal); }}>Edit</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit/Add Modal */}
      {modal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h3>{(form as Event).id ? 'Edit Event' : 'Add Event'}</h3>
            <div className={styles.formGrid}>
              <div className={`${styles.formField} ${styles.fullWidth}`}>
                <label>Title</label>
                <input value={form.title || ''} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              </div>
              <div className={styles.formField}>
                <label>Type</label>
                <select value={form.type || 'weekly'} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                  {EVENT_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
                </select>
              </div>
              <div className={styles.formField}>
                <label>Type Label</label>
                <input value={form.type_label || ''} onChange={(e) => setForm({ ...form, type_label: e.target.value })} placeholder="e.g. Weekly Service" />
              </div>
              <div className={styles.formField}>
                <label>Date Text</label>
                <input value={form.date_text || ''} onChange={(e) => setForm({ ...form, date_text: e.target.value })} placeholder="e.g. Every Sunday" />
              </div>
              <div className={styles.formField}>
                <label>Time Text</label>
                <input value={form.time_text || ''} onChange={(e) => setForm({ ...form, time_text: e.target.value })} placeholder="e.g. 9:00 AM" />
              </div>
              <div className={`${styles.formField} ${styles.fullWidth}`}>
                <label>Location</label>
                <input value={form.location || ''} onChange={(e) => setForm({ ...form, location: e.target.value })} />
              </div>
              <div className={styles.formField}>
                <label>Countdown Date/Time</label>
                <input type="datetime-local" value={form.countdown_datetime?.slice(0, 16) || ''} onChange={(e) => setForm({ ...form, countdown_datetime: e.target.value })} />
              </div>
              <div className={styles.formField}>
                <label>Featured?</label>
                <select value={form.is_featured ? 'yes' : 'no'} onChange={(e) => setForm({ ...form, is_featured: e.target.value === 'yes' })}>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </div>
              <div className={`${styles.formField} ${styles.fullWidth}`}>
                <label>Description</label>
                <textarea value={form.description || ''} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
            </div>
            <div className={styles.modalFooter}>
              <button className={styles.btnCancel} onClick={() => setModal(false)}>Cancel</button>
              <button className={styles.btnSave} onClick={handleSave} disabled={saving}>
                {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
