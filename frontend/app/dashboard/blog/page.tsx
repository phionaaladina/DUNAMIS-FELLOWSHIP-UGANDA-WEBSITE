'use client';
import { useEffect, useRef, useState } from 'react';
import { MdVisibility, MdEdit, MdDelete } from 'react-icons/md';
import { apiAuthFetch, apiAuthPost, apiAuthPut, apiAuthDelete, apiAuthPostFile, apiAuthPutFile } from '@/lib/api';
import { compressImage } from '@/lib/image';
import styles from '../dashboard.module.css';

interface BlogPost {
  id: number;
  title: string;
  category: string;
  author: string;
  excerpt: string;
  content: string;
  date: string;
  read_time?: string;
  is_featured: boolean;
  is_downloadable: boolean;
  price?: string;
  purchase_url?: string;
  image?: string;
  image_file_url?: string | null;
}

const EMPTY: Partial<BlogPost> = {
  title: '', category: 'Devotionals', author: '', excerpt: '',
  content: '', date: '', read_time: '', is_featured: false, is_downloadable: false,
  price: '', purchase_url: '', image: '',
};

const CATEGORIES = ['Devotionals', 'Bible Study Guides', 'Articles', 'Books'];

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [viewModal, setViewModal] = useState<BlogPost | null>(null);
  const [form, setForm] = useState<Partial<BlogPost>>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [compressing, setCompressing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function load() {
    apiAuthFetch<BlogPost[]>('/blog/admin/')
      .then(setPosts)
      .catch(console.error)
      .finally(() => setLoading(false));
  }

  useEffect(() => { load(); }, []);

  function openAdd() { setForm(EMPTY); setImageFile(null); setModal(true); }
  function openEdit(p: BlogPost) { setForm(p); setImageFile(null); setModal(true); }

  async function handleSave() {
    setSaving(true);
    try {
      const id = (form as BlogPost).id;
      if (imageFile) {
        const fd = new FormData();
        Object.entries(form).forEach(([key, value]) => {
          if (key === 'id' || key === 'image_file_url') return;
          fd.append(key, value === null || value === undefined ? '' : String(value));
        });
        fd.append('image_file', imageFile);
        if (id) {
          await apiAuthPutFile(`/blog/admin/${id}/`, fd);
        } else {
          await apiAuthPostFile('/blog/admin/', fd);
        }
      } else if (id) {
        await apiAuthPut(`/blog/admin/${id}/`, form);
      } else {
        await apiAuthPost('/blog/admin/', form);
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
    if (!confirm('Delete this post?')) return;
    try {
      await apiAuthDelete(`/blog/admin/${id}/`);
      load();
    } catch (e: unknown) {
      alert((e as Error).message);
    }
  }

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1>Blog</h1>
        <button className={styles.addBtn} onClick={openAdd}>+ Add Post</button>
      </div>

      <div className={styles.table}>
        <div className={styles.tableHeader}>
          <h2>All Posts ({posts.length})</h2>
        </div>
        <div className={styles.tableWrap}>
          {loading ? (
            <p className={styles.loading}>Loading...</p>
          ) : posts.length === 0 ? (
            <p className={styles.emptyState}>No posts yet.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Author</th>
                  <th>Date</th>
                  <th>Featured</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((p) => (
                  <tr key={p.id}>
                    <td>{p.title}</td>
                    <td><span className={`${styles.badge} ${styles.blue}`}>{p.category}</span></td>
                    <td>{p.author}</td>
                    <td>{p.date}</td>
                    <td><span className={`${styles.badge} ${p.is_featured ? styles.gold : styles.red}`}>{p.is_featured ? 'Yes' : 'No'}</span></td>
                    <td>
                      <div className={styles.actionBtns}>
                        <button className={`${styles.btnSm} ${styles.btnRead}`} title="View" onClick={() => setViewModal(p)}><MdVisibility size={16} /></button>
                        <button className={`${styles.btnSm} ${styles.btnEdit}`} title="Edit" onClick={() => openEdit(p)}><MdEdit size={16} /></button>
                        <button className={`${styles.btnSm} ${styles.btnDelete}`} title="Delete" onClick={() => handleDelete(p.id)}><MdDelete size={16} /></button>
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
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
              <span className={`${styles.badge} ${styles.blue}`}>{viewModal.category}</span>
              {viewModal.is_featured && <span className={`${styles.badge} ${styles.gold}`}>Featured</span>}
              {viewModal.is_downloadable && <span className={`${styles.badge} ${styles.green}`}>Downloadable</span>}
            </div>
            <p style={{ fontSize: '0.8rem', color: '#888', marginBottom: '0.75rem' }}>
              By {viewModal.author} · {viewModal.date}{viewModal.read_time ? ` · ${viewModal.read_time}` : ''}
            </p>
            {viewModal.excerpt && (
              <p style={{ fontStyle: 'italic', color: '#555', marginBottom: '0.75rem', fontSize: '0.9rem' }}>{viewModal.excerpt}</p>
            )}
            <p style={{ lineHeight: 1.7, color: '#333', fontSize: '0.9rem', maxHeight: 200, overflowY: 'auto' }}>{viewModal.content}</p>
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
            <h3>{(form as BlogPost).id ? 'Edit Post' : 'Add Post'}</h3>
            <div className={styles.formGrid}>
              <div className={`${styles.formField} ${styles.fullWidth}`}>
                <label>Title</label>
                <input value={form.title || ''} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              </div>
              <div className={styles.formField}>
                <label>Category</label>
                <select value={form.category || 'Devotionals'} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className={styles.formField}>
                <label>Author</label>
                <input value={form.author || ''} onChange={(e) => setForm({ ...form, author: e.target.value })} />
              </div>
              <div className={`${styles.formField} ${styles.fullWidth}`}>
                <label>{form.category === 'Books' ? 'Cover Image' : 'Image'} (optional — paste a URL or upload a file)</label>
                <input
                  value={form.image || ''}
                  onChange={(e) => { setForm({ ...form, image: e.target.value }); setImageFile(null); }}
                  placeholder="https://..."
                  disabled={!!imageFile}
                />
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  style={{ marginTop: '0.5rem' }}
                  onChange={async (e) => {
                    const f = e.target.files?.[0] ?? null;
                    if (!f) { setImageFile(null); return; }
                    setCompressing(true);
                    try {
                      setImageFile(await compressImage(f));
                    } finally {
                      setCompressing(false);
                    }
                  }}
                />
                {compressing && <p style={{ fontSize: '0.8rem', color: '#6b7280', marginTop: '0.375rem' }}>Preparing image...</p>}
                {(imageFile || form.image_file_url || form.image) && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={imageFile ? URL.createObjectURL(imageFile) : (form.image_file_url || form.image)}
                    alt="Preview"
                    style={{ marginTop: '0.5rem', maxHeight: '90px', borderRadius: '0.375rem' }}
                  />
                )}
              </div>
              <div className={styles.formField}>
                <label>Date</label>
                <input type="date" value={form.date || ''} onChange={(e) => setForm({ ...form, date: e.target.value })} />
              </div>
              {form.category !== 'Books' && (
                <div className={styles.formField}>
                  <label>Read Time</label>
                  <input value={form.read_time || ''} onChange={(e) => setForm({ ...form, read_time: e.target.value })} placeholder="e.g. 5 min read" />
                </div>
              )}
              {form.category === 'Books' && (
                <div className={styles.formField}>
                  <label>Price</label>
                  <input value={form.price || ''} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="e.g. $15.99" />
                </div>
              )}
              <div className={`${styles.formField} ${styles.fullWidth}`}>
                <label>{form.category === 'Books' ? 'Short Description' : 'Excerpt'}</label>
                <textarea value={form.excerpt || ''} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} />
              </div>
              {form.category === 'Books' ? (
                <div className={`${styles.formField} ${styles.fullWidth}`}>
                  <label>Purchase Link (where readers buy the book — Selar, your store, etc.)</label>
                  <input
                    value={form.purchase_url || ''}
                    onChange={(e) => setForm({ ...form, purchase_url: e.target.value })}
                    placeholder="https://..."
                  />
                </div>
              ) : (
                <div className={`${styles.formField} ${styles.fullWidth}`}>
                  <label>Content</label>
                  <textarea value={form.content || ''} onChange={(e) => setForm({ ...form, content: e.target.value })} style={{ minHeight: 120 }} />
                </div>
              )}
              <div className={styles.formField}>
                <label>Featured?</label>
                <select value={form.is_featured ? 'yes' : 'no'} onChange={(e) => setForm({ ...form, is_featured: e.target.value === 'yes' })}>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </div>
              <div className={styles.formField}>
                <label>Downloadable?</label>
                <select value={form.is_downloadable ? 'yes' : 'no'} onChange={(e) => setForm({ ...form, is_downloadable: e.target.value === 'yes' })}>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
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
