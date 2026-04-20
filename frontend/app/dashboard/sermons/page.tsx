'use client';
import { useEffect, useState } from 'react';
import { MdVisibility, MdEdit, MdDelete } from 'react-icons/md';
import { apiAuthFetch, apiAuthPost, apiAuthPut, apiAuthDelete } from '@/lib/api';
import styles from '../dashboard.module.css';

interface Sermon {
  id: number;
  series: number;
  series_title?: string;
  type: string;
  title: string;
  speaker: string;
  date: string;
  media_url?: string;
  image?: string;
}

interface Series {
  id: number;
  title: string;
  description: string;
  sermons: Sermon[];
}

type SermonWithName = Sermon & { series_name: string };

const EMPTY_SERMON: Partial<Sermon> = { title: '', speaker: '', type: 'video', date: '', media_url: '', series: 0 };
const EMPTY_SERIES = { title: '', description: '' };

export default function SermonsPage() {
  const [seriesList, setSeriesList] = useState<Series[]>([]);
  const [allSermons, setAllSermons] = useState<SermonWithName[]>([]);
  const [loading, setLoading] = useState(true);
  const [sermonModal, setSermonModal] = useState(false);
  const [seriesModal, setSeriesModal] = useState(false);
  const [viewModal, setViewModal] = useState<SermonWithName | null>(null);
  const [form, setForm] = useState<Partial<Sermon>>(EMPTY_SERMON);
  const [seriesForm, setSeriesForm] = useState(EMPTY_SERIES);
  const [saving, setSaving] = useState(false);

  function load() {
    apiAuthFetch<Series[]>('/sermons/admin/series/')
      .then((data) => {
        setSeriesList(data);
        setAllSermons(data.flatMap((s) => s.sermons.map((ser) => ({ ...ser, series_name: s.title }))));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }

  useEffect(() => { load(); }, []);

  function openAdd() { setForm(EMPTY_SERMON); setSermonModal(true); }
  function openEdit(s: SermonWithName) { setForm(s); setSermonModal(true); }

  async function handleSave() {
    if (!form.series) { alert('Please select a series'); return; }
    setSaving(true);
    try {
      if ((form as Sermon).id) {
        await apiAuthPut(`/sermons/admin/sermons/${(form as Sermon).id}/`, form);
      } else {
        await apiAuthPost('/sermons/admin/sermons/', form);
      }
      setSermonModal(false);
      load();
    } catch (e: unknown) {
      alert((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm('Delete this sermon?')) return;
    try {
      await apiAuthDelete(`/sermons/admin/sermons/${id}/`);
      load();
    } catch (e: unknown) {
      alert((e as Error).message);
    }
  }

  async function handleSeriesSave() {
    if (!seriesForm.title) { alert('Title is required'); return; }
    setSaving(true);
    try {
      await apiAuthPost('/sermons/admin/series/', seriesForm);
      setSeriesModal(false);
      setSeriesForm(EMPTY_SERIES);
      load();
    } catch (e: unknown) {
      alert((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1>Sermons</h1>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className={styles.addBtn} style={{ background: '#1a1a2e' }} onClick={() => { setSeriesForm(EMPTY_SERIES); setSeriesModal(true); }}>
            + Add Series
          </button>
          <button className={styles.addBtn} onClick={openAdd}>+ Add Sermon</button>
        </div>
      </div>

      <div className={styles.table}>
        <div className={styles.tableHeader}>
          <h2>All Sermons ({allSermons.length})</h2>
        </div>
        <div className={styles.tableWrap}>
          {loading ? (
            <p className={styles.loading}>Loading...</p>
          ) : allSermons.length === 0 ? (
            <p className={styles.emptyState}>No sermons yet. Add a series first, then add sermons.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Speaker</th>
                  <th>Series</th>
                  <th>Type</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {allSermons.map((s) => (
                  <tr key={s.id}>
                    <td>{s.title}</td>
                    <td>{s.speaker}</td>
                    <td>{s.series_name}</td>
                    <td>
                      <span className={`${styles.badge} ${s.type === 'video' ? styles.blue : styles.yellow}`}>
                        {s.type}
                      </span>
                    </td>
                    <td>{s.date}</td>
                    <td>
                      <div className={styles.actionBtns}>
                        <button className={`${styles.btnSm} ${styles.btnRead}`} title="View" onClick={() => setViewModal(s)}><MdVisibility size={16} /></button>
                        <button className={`${styles.btnSm} ${styles.btnEdit}`} title="Edit" onClick={() => openEdit(s)}><MdEdit size={16} /></button>
                        <button className={`${styles.btnSm} ${styles.btnDelete}`} title="Delete" onClick={() => handleDelete(s.id)}><MdDelete size={16} /></button>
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
              <div><strong>Speaker:</strong> {viewModal.speaker}</div>
              <div><strong>Series:</strong> {viewModal.series_name}</div>
              <div><strong>Type:</strong> {viewModal.type}</div>
              <div><strong>Date:</strong> {viewModal.date}</div>
              {viewModal.media_url && <div><strong>Media URL:</strong> <a href={viewModal.media_url} target="_blank" rel="noreferrer" style={{ color: '#f18228', wordBreak: 'break-all' }}>{viewModal.media_url}</a></div>}
            </div>
            <div className={styles.modalFooter}>
              <button className={styles.btnCancel} onClick={() => setViewModal(null)}>Close</button>
              <button className={styles.btnSave} onClick={() => { setViewModal(null); openEdit(viewModal); }}>Edit</button>
            </div>
          </div>
        </div>
      )}

      {/* Sermon Modal */}
      {sermonModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h3>{(form as Sermon).id ? 'Edit Sermon' : 'Add Sermon'}</h3>
            <div className={styles.formGrid}>
              <div className={`${styles.formField} ${styles.fullWidth}`}>
                <label>Title</label>
                <input value={form.title || ''} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              </div>
              <div className={styles.formField}>
                <label>Speaker</label>
                <input value={form.speaker || ''} onChange={(e) => setForm({ ...form, speaker: e.target.value })} />
              </div>
              <div className={styles.formField}>
                <label>Date</label>
                <input type="date" value={form.date || ''} onChange={(e) => setForm({ ...form, date: e.target.value })} />
              </div>
              <div className={styles.formField}>
                <label>Type</label>
                <select value={form.type || 'video'} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                  <option value="video">Video</option>
                  <option value="audio">Audio</option>
                </select>
              </div>
              <div className={styles.formField}>
                <label>Series *</label>
                <select value={form.series || ''} onChange={(e) => setForm({ ...form, series: Number(e.target.value) })}>
                  <option value="">— Select series —</option>
                  {seriesList.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
                </select>
              </div>
              <div className={`${styles.formField} ${styles.fullWidth}`}>
                <label>Media URL</label>
                <input value={form.media_url || ''} onChange={(e) => setForm({ ...form, media_url: e.target.value })} placeholder="YouTube or audio link" />
              </div>
            </div>
            <div className={styles.modalFooter}>
              <button className={styles.btnCancel} onClick={() => setSermonModal(false)}>Cancel</button>
              <button className={styles.btnSave} onClick={handleSave} disabled={saving}>
                {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Series Modal */}
      {seriesModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h3>Add Sermon Series</h3>
            <div className={styles.formGrid}>
              <div className={`${styles.formField} ${styles.fullWidth}`}>
                <label>Series Title</label>
                <input value={seriesForm.title} onChange={(e) => setSeriesForm({ ...seriesForm, title: e.target.value })} />
              </div>
              <div className={`${styles.formField} ${styles.fullWidth}`}>
                <label>Description</label>
                <textarea value={seriesForm.description} onChange={(e) => setSeriesForm({ ...seriesForm, description: e.target.value })} />
              </div>
            </div>
            <div className={styles.modalFooter}>
              <button className={styles.btnCancel} onClick={() => setSeriesModal(false)}>Cancel</button>
              <button className={styles.btnSave} onClick={handleSeriesSave} disabled={saving}>
                {saving ? 'Saving...' : 'Create Series'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
