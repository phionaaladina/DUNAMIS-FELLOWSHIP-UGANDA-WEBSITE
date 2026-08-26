'use client';
import { useEffect, useRef, useState } from 'react';
import { MdVisibility, MdEdit, MdDelete } from 'react-icons/md';
import { apiAuthFetch, apiAuthPost, apiAuthPut, apiAuthDelete, apiAuthUploadWithProgress, API_BASE } from '@/lib/api';
import styles from '../dashboard.module.css';

interface Sermon {
  id: number;
  series: number | null;
  series_title?: string | null;
  type: string;
  title: string;
  speaker: string;
  date: string;
  media_url?: string;
  media_file?: string | null;
  file_url?: string | null;
  image?: string;
  image_url?: string;
}

// Grabs a single frame from a <video> element (once it's seeked to a target
// time) and returns it as a JPEG File. Shared by the local-file capture and
// the existing-upload capture below.
function grabFrame(video: HTMLVideoElement): Promise<File | null> {
  return new Promise((resolve) => {
    video.addEventListener('loadedmetadata', () => {
      video.currentTime = Math.min(1, video.duration / 2 || 0);
    }, { once: true });

    video.addEventListener('seeked', () => {
      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx || canvas.width === 0) { resolve(null); return; }
      try {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        canvas.toBlob((blob) => {
          resolve(blob ? new File([blob], 'auto-thumbnail.jpg', { type: 'image/jpeg' }) : null);
        }, 'image/jpeg', 0.85);
      } catch {
        // Tainted canvas — the video came from a cross-origin URL without
        // CORS headers, so pixel data can't be read out.
        resolve(null);
      }
    }, { once: true });

    video.addEventListener('error', () => resolve(null), { once: true });
  });
}

// Used when a video file is freshly selected in the file picker — always
// works, since it's a local object URL (same-origin).
function captureVideoFrame(file: File): Promise<File | null> {
  const video = document.createElement('video');
  video.muted = true;
  video.playsInline = true;
  video.preload = 'metadata';
  const objectUrl = URL.createObjectURL(file);
  video.src = objectUrl;
  return grabFrame(video).finally(() => URL.revokeObjectURL(objectUrl));
}

// Used to (re)generate a thumbnail for a video that's already uploaded —
// only works if the media host sends CORS headers, since the video URL is
// cross-origin (api subdomain vs the dashboard's own domain). Callers should
// treat a null result as "not supported here" and fall back to asking for a
// manual upload.
function captureVideoFrameFromUrl(url: string): Promise<File | null> {
  const video = document.createElement('video');
  video.muted = true;
  video.playsInline = true;
  video.crossOrigin = 'anonymous';
  video.preload = 'metadata';
  video.src = url;
  return grabFrame(video);
}

interface Series {
  id: number;
  title: string;
  description: string;
  sermons: Sermon[];
}

type SermonWithName = Sermon & { series_name: string };

const todayStr = () => new Date().toISOString().slice(0, 10);

const EMPTY_SERMON = (): Partial<Sermon> => ({ title: '', speaker: '', type: 'video', date: todayStr(), media_url: '', image_url: '', series: null });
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
  const [mediaFile, setMediaFile] = useState<File | null>(null);
  const [removeFile, setRemoveFile] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [autoThumb, setAutoThumb] = useState<File | null>(null);
  const [removeImageFile, setRemoveImageFile] = useState(false);
  const [generatingThumb, setGeneratingThumb] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [addingNewSpeaker, setAddingNewSpeaker] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [localImagePreview, setLocalImagePreview] = useState<string | null>(null);
  useEffect(() => {
    const file = imageFile || autoThumb;
    if (!file) { setLocalImagePreview(null); return; }
    const url = URL.createObjectURL(file);
    setLocalImagePreview(url);
    return () => URL.revokeObjectURL(url);
  }, [imageFile, autoThumb]);

  const imagePreviewUrl = localImagePreview || (!removeImageFile ? form.image : null) || null;

  const speakerOptions = Array.from(new Set(allSermons.map((s) => s.speaker).filter(Boolean))).sort();

  function load() {
    Promise.all([
      apiAuthFetch<Series[]>('/sermons/admin/series/'),
      apiAuthFetch<Sermon[]>('/sermons/admin/sermons/'),
    ])
      .then(([seriesData, sermonsData]) => {
        setSeriesList(seriesData);
        setAllSermons(sermonsData.map((s) => ({ ...s, series_name: s.series_title || 'No series' })));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }

  useEffect(() => { load(); }, []);

  function openAdd() {
    setForm(EMPTY_SERMON());
    setMediaFile(null);
    setRemoveFile(false);
    setImageFile(null);
    setAutoThumb(null);
    setRemoveImageFile(false);
    setAddingNewSpeaker(false);
    setSermonModal(true);
  }

  function openEdit(s: SermonWithName) {
    setForm(s);
    setMediaFile(null);
    setRemoveFile(false);
    setImageFile(null);
    setAutoThumb(null);
    setRemoveImageFile(false);
    setAddingNewSpeaker(false);
    setSermonModal(true);
  }

  async function handleVideoFileChange(file: File | null) {
    setMediaFile(file);
    if (file) setRemoveFile(false);
    setAutoThumb(null);
    // Auto-generate a thumbnail from the video only when the admin hasn't
    // already provided a cover image of their own.
    if (file && !imageFile && !form.image_url && !form.image) {
      setGeneratingThumb(true);
      const frame = await captureVideoFrame(file);
      setGeneratingThumb(false);
      if (frame) setAutoThumb(frame);
    }
  }

  async function handleSave() {
    if (!form.title?.trim()) { alert('Title is required'); return; }
    if (!form.speaker?.trim()) { alert('Speaker is required'); return; }

    const hasExistingFile = !!form.file_url && !removeFile;
    if (form.type === 'video' && !form.media_url?.trim() && !mediaFile && !hasExistingFile) {
      alert('Provide a YouTube URL or upload a video file before saving.');
      return;
    }
    if (form.type === 'audio' && !mediaFile && !hasExistingFile) {
      alert('Please upload an audio file before saving.');
      return;
    }

    setSaving(true);
    setUploadProgress(mediaFile ? 0 : null);
    try {
      const id = (form as Sermon).id;
      const date = form.date || todayStr();
      const thumbFile = imageFile || autoThumb;
      if (mediaFile || thumbFile) {
        const fd = new FormData();
        fd.append('title', form.title || '');
        fd.append('speaker', form.speaker || '');
        fd.append('date', date);
        fd.append('type', form.type || 'video');
        if (form.series) fd.append('series', String(form.series));
        fd.append('media_url', form.media_url || '');
        fd.append('image_url', form.image_url || '');
        if (mediaFile) fd.append('media_file', mediaFile);
        if (thumbFile) fd.append('image_file', thumbFile);
        else if (removeImageFile) fd.append('clear_image_file', 'true');
        if (id) {
          await apiAuthUploadWithProgress(
            'PUT', `/sermons/admin/sermons/${id}/`, fd, setUploadProgress
          );
        } else {
          await apiAuthUploadWithProgress(
            'POST', '/sermons/admin/sermons/', fd, setUploadProgress
          );
        }
      } else {
        const payload: Record<string, unknown> = { ...form, date, series: form.series || null };
        delete payload.media_file;
        delete payload.file_url;
        delete payload.series_title;
        delete payload.image;
        if (removeFile) payload.clear_media_file = true;
        if (removeImageFile) payload.clear_image_file = true;
        if (id) {
          await apiAuthPut(`/sermons/admin/sermons/${id}/`, payload);
        } else {
          await apiAuthPost('/sermons/admin/sermons/', payload);
        }
      }
      setSermonModal(false);
      load();
    } catch (e: unknown) {
      alert((e as Error).message);
    } finally {
      setSaving(false);
      setUploadProgress(null);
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
                  <th>Media</th>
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
                      {s.type === 'video' && s.media_url
                        ? <span style={{ color: '#f18228', fontSize: '0.8rem' }}>YouTube</span>
                        : s.file_url
                          ? <a href={`${API_BASE}/sermons/${s.id}/download/`} style={{ color: '#f18228', fontSize: '0.8rem' }}>{s.type === 'video' ? 'Video file' : 'Audio file'}</a>
                          : <span style={{ color: '#9ca3af', fontSize: '0.8rem' }}>—</span>
                      }
                    </td>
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
              {viewModal.type === 'video' && viewModal.media_url && (
                <div><strong>YouTube URL:</strong> <a href={viewModal.media_url} target="_blank" rel="noreferrer" style={{ color: '#f18228', wordBreak: 'break-all' }}>{viewModal.media_url}</a></div>
              )}
              {viewModal.type === 'video' && viewModal.file_url && (
                <div>
                  <strong>Video file:</strong>{' '}
                  <a href={`${API_BASE}/sermons/${viewModal.id}/download/`} style={{ color: '#f18228' }}>Download</a>
                  <video controls src={viewModal.file_url} style={{ display: 'block', marginTop: '0.5rem', width: '100%', maxHeight: '260px' }} />
                </div>
              )}
              {viewModal.type === 'audio' && viewModal.file_url && (
                <div>
                  <strong>Audio file:</strong>{' '}
                  <a href={`${API_BASE}/sermons/${viewModal.id}/download/`} style={{ color: '#f18228' }}>Download</a>
                  <audio controls src={viewModal.file_url} style={{ display: 'block', marginTop: '0.5rem', width: '100%' }} />
                </div>
              )}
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
                {addingNewSpeaker ? (
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input
                      value={form.speaker || ''}
                      onChange={(e) => setForm({ ...form, speaker: e.target.value })}
                      placeholder="Enter speaker name"
                      autoFocus
                    />
                    <button
                      type="button"
                      className={styles.btnCancel}
                      onClick={() => { setAddingNewSpeaker(false); setForm({ ...form, speaker: speakerOptions[0] || '' }); }}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <select
                    value={form.speaker || ''}
                    onChange={(e) => {
                      if (e.target.value === '__new__') { setAddingNewSpeaker(true); setForm({ ...form, speaker: '' }); }
                      else setForm({ ...form, speaker: e.target.value });
                    }}
                  >
                    <option value="">— Select speaker —</option>
                    {speakerOptions.map((sp) => <option key={sp} value={sp}>{sp}</option>)}
                    <option value="__new__">+ Add new speaker…</option>
                  </select>
                )}
              </div>
              <div className={styles.formField}>
                <label>Date</label>
                <input type="date" value={form.date || ''} onChange={(e) => setForm({ ...form, date: e.target.value })} />
              </div>
              <div className={styles.formField}>
                <label>Type</label>
                <select value={form.type || 'video'} onChange={(e) => { setForm({ ...form, type: e.target.value, image_url: e.target.value === 'audio' ? '' : form.image_url }); setMediaFile(null); setImageFile(null); setAutoThumb(null); }}>
                  <option value="video">Video</option>
                  <option value="audio">Audio</option>
                </select>
              </div>
              <div className={styles.formField}>
                <label>Series (optional)</label>
                <select value={form.series || ''} onChange={(e) => setForm({ ...form, series: e.target.value ? Number(e.target.value) : null })}>
                  <option value="">— No series (standalone teaching) —</option>
                  {seriesList.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
                </select>
              </div>
              {form.type === 'video' && (
              <div className={`${styles.formField} ${styles.fullWidth}`}>
                <label>Cover Image (optional) — upload a file, paste a URL, or leave both blank to use the YouTube thumbnail</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const f = e.target.files?.[0] ?? null;
                    setImageFile(f);
                    setAutoThumb(null);
                    if (f) { setRemoveImageFile(false); setForm({ ...form, image_url: '' }); }
                  }}
                />
                <input
                  style={{ marginTop: '0.5rem' }}
                  value={form.image_url || ''}
                  onChange={(e) => { setForm({ ...form, image_url: e.target.value }); setImageFile(null); setAutoThumb(null); }}
                  placeholder="Or paste an image URL: https://..."
                />
                {autoThumb && !imageFile && (
                  <p style={{ fontSize: '0.8rem', color: '#6b7280', marginTop: '0.375rem' }}>
                    Auto-generated from the uploaded video — upload a file or paste a URL above to replace it.
                  </p>
                )}
                {generatingThumb && (
                  <p style={{ fontSize: '0.8rem', color: '#6b7280', marginTop: '0.375rem' }}>
                    Generating thumbnail from video…
                  </p>
                )}
                {mediaFile && !imageFile && !autoThumb && !form.image_url && !generatingThumb && (
                  <p style={{ fontSize: '0.8rem', color: '#dc2626', marginTop: '0.375rem' }}>
                    Couldn&apos;t auto-generate a thumbnail from this video — please upload a cover image above.
                  </p>
                )}
                {!mediaFile && form.file_url && !imagePreviewUrl && (
                  <button
                    type="button"
                    className={styles.btnSm}
                    style={{ marginTop: '0.5rem' }}
                    disabled={generatingThumb}
                    onClick={async () => {
                      setGeneratingThumb(true);
                      const frame = await captureVideoFrameFromUrl(form.file_url!);
                      setGeneratingThumb(false);
                      if (frame) setAutoThumb(frame);
                      else alert("Couldn't generate a thumbnail from the existing video automatically. Please upload a cover image manually instead.");
                    }}
                  >
                    {generatingThumb ? 'Generating…' : 'Generate Thumbnail from Video'}
                  </button>
                )}
                {imagePreviewUrl && (
                  <div style={{ marginTop: '0.5rem' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={imagePreviewUrl} alt="Cover preview" style={{ maxHeight: '90px', borderRadius: '0.375rem' }} />
                    {form.image && !imageFile && !autoThumb && (
                      <button
                        type="button"
                        onClick={() => { setRemoveImageFile(true); setForm({ ...form, image_url: '' }); }}
                        style={{ display: 'block', marginTop: '0.375rem', color: '#dc2626', background: 'none', border: 'none', padding: 0, cursor: 'pointer', textDecoration: 'underline', fontSize: '0.8rem' }}
                      >
                        Remove cover image
                      </button>
                    )}
                  </div>
                )}
              </div>
              )}

              {form.type === 'video' ? (
                <>
                  <div className={`${styles.formField} ${styles.fullWidth}`}>
                    <label>YouTube URL (leave blank if uploading a video file)</label>
                    <input
                      value={form.media_url || ''}
                      onChange={(e) => setForm({ ...form, media_url: e.target.value })}
                      placeholder="https://www.youtube.com/watch?v=..."
                    />
                  </div>
                  <div className={`${styles.formField} ${styles.fullWidth}`}>
                    <label>Or Upload Video File (MP4 / MOV / etc.)</label>
                    {form.file_url && !mediaFile && !removeFile && (
                      <p style={{ fontSize: '0.8rem', color: '#6b7280', marginBottom: '0.5rem' }}>
                        Current file:{' '}
                        <a href={`${API_BASE}/sermons/${(form as Sermon).id}/download/`} style={{ color: '#f18228' }}>
                          Download existing
                        </a>
                        {' '}— upload a new file to replace it, or{' '}
                        <button
                          type="button"
                          onClick={() => setRemoveFile(true)}
                          style={{ color: '#dc2626', background: 'none', border: 'none', padding: 0, cursor: 'pointer', textDecoration: 'underline', fontSize: 'inherit' }}
                        >
                          remove it
                        </button>
                      </p>
                    )}
                    {removeFile && (
                      <p style={{ fontSize: '0.8rem', color: '#dc2626', marginBottom: '0.5rem' }}>
                        Current file will be removed when you save.{' '}
                        <button
                          type="button"
                          onClick={() => setRemoveFile(false)}
                          style={{ color: '#f18228', background: 'none', border: 'none', padding: 0, cursor: 'pointer', textDecoration: 'underline', fontSize: 'inherit' }}
                        >
                          Undo
                        </button>
                      </p>
                    )}
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="video/*"
                      onChange={(e) => handleVideoFileChange(e.target.files?.[0] ?? null)}
                    />
                    {mediaFile && (
                      <p style={{ fontSize: '0.8rem', color: '#6b7280', marginTop: '0.375rem' }}>
                        Selected: {mediaFile.name} ({(mediaFile.size / 1024 / 1024).toFixed(1)} MB)
                      </p>
                    )}
                    {saving && uploadProgress !== null && (
                      <div style={{ marginTop: '0.5rem' }}>
                        <div style={{ height: '8px', borderRadius: '4px', background: '#e5e7eb', overflow: 'hidden' }}>
                          <div style={{ height: '100%', width: `${uploadProgress}%`, background: '#f18228', transition: 'width 0.15s ease' }} />
                        </div>
                        <p style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
                          Uploading... {uploadProgress}%
                        </p>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className={`${styles.formField} ${styles.fullWidth}`}>
                  <label>Audio File (MP3 / M4A / WAV / etc.)</label>
                  {form.file_url && !mediaFile && (
                    <p style={{ fontSize: '0.8rem', color: '#6b7280', marginBottom: '0.5rem' }}>
                      Current file:{' '}
                      <a href={`${API_BASE}/sermons/${(form as Sermon).id}/download/`} style={{ color: '#f18228' }}>
                        Download existing
                      </a>
                      {' '}— upload a new file to replace it
                    </p>
                  )}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="audio/*"
                    onChange={(e) => setMediaFile(e.target.files?.[0] ?? null)}
                  />
                  {mediaFile && (
                    <p style={{ fontSize: '0.8rem', color: '#6b7280', marginTop: '0.375rem' }}>
                      Selected: {mediaFile.name} ({(mediaFile.size / 1024 / 1024).toFixed(1)} MB)
                    </p>
                  )}
                  {saving && uploadProgress !== null && (
                    <div style={{ marginTop: '0.5rem' }}>
                      <div style={{ height: '8px', borderRadius: '4px', background: '#e5e7eb', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${uploadProgress}%`, background: '#f18228', transition: 'width 0.15s ease' }} />
                      </div>
                      <p style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
                        Uploading... {uploadProgress}%
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
            <div className={styles.modalFooter}>
              <button className={styles.btnCancel} onClick={() => setSermonModal(false)}>Cancel</button>
              <button className={styles.btnSave} onClick={handleSave} disabled={saving}>
                {saving
                  ? (uploadProgress !== null ? `Uploading... ${uploadProgress}%` : 'Saving...')
                  : 'Save'}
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
