'use client';
import { useEffect, useState } from 'react';
import { MdEdit, MdDelete, MdAdd, MdImage } from 'react-icons/md';
import { apiAuthFetch, apiAuthDelete, apiAuthPost, apiAuthPatch, API_BASE } from '@/lib/api';
import styles from '../dashboard.module.css';

const MEDIA_BASE = API_BASE.replace('/api', '');

function imgUrl(path: string) {
  if (!path) return '';
  if (path.startsWith('http')) return path;
  return `${MEDIA_BASE}${path}`;
}

interface Photo {
  id: number;
  image: string;
  caption: string;
  order: number;
}

interface Collection {
  id: number;
  name: string;
  date: string;
  category: string;
  cover_image: string;
  order: number;
  photos: Photo[];
}

export default function GalleryAdminPage() {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Collection | null>(null);
  const [editCoverFile, setEditCoverFile] = useState<File | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [newCollection, setNewCollection] = useState({ name: '', date: '', category: '' });
  const [newCoverFile, setNewCoverFile] = useState<File | null>(null);
  const [managingPhotos, setManagingPhotos] = useState<Collection | null>(null);
  const [newPhoto, setNewPhoto] = useState<{ image: File | null; caption: string; order: number }>({ image: null, caption: '', order: 0 });

  function load() {
    apiAuthFetch<Collection[]>('/gallery/admin/collections/')
      .then(setCollections)
      .catch(console.error)
      .finally(() => setLoading(false));
  }

  useEffect(() => { load(); }, []);

  async function handleCreateCollection(e: React.FormEvent) {
    e.preventDefault();
    try {
      const fd = new FormData();
      fd.append('name', newCollection.name);
      fd.append('date', newCollection.date);
      fd.append('category', newCollection.category);
      if (newCoverFile) fd.append('cover_image', newCoverFile);
      await apiAuthPost('/gallery/admin/collections/', fd);
      setIsCreating(false);
      setNewCollection({ name: '', date: '', category: '' });
      setNewCoverFile(null);
      load();
    } catch (e: any) { alert(e.message); }
  }

  async function handleUpdateCollection(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    try {
      const fd = new FormData();
      fd.append('name', editing.name);
      fd.append('date', editing.date);
      fd.append('category', editing.category);
      fd.append('order', String(editing.order));
      if (editCoverFile) fd.append('cover_image', editCoverFile);
      await apiAuthPatch(`/gallery/admin/collections/${editing.id}/`, fd);
      setEditing(null);
      setEditCoverFile(null);
      load();
    } catch (e: any) { alert(e.message); }
  }

  async function handleDeleteCollection(id: number) {
    if (!confirm('Delete this collection and all its photos?')) return;
    try {
      await apiAuthDelete(`/gallery/admin/collections/${id}/`);
      load();
    } catch (e: any) { alert(e.message); }
  }

  async function handleAddPhoto(e: React.FormEvent) {
    e.preventDefault();
    if (!managingPhotos || !newPhoto.image) return;
    try {
      const fd = new FormData();
      fd.append('image', newPhoto.image);
      fd.append('caption', newPhoto.caption);
      fd.append('order', String(newPhoto.order));
      fd.append('collection', String(managingPhotos.id));
      await apiAuthPost('/gallery/admin/photos/', fd);
      setNewPhoto({ image: null, caption: '', order: 0 });
      const fileInput = document.getElementById('photo-upload') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
      const updated = await apiAuthFetch<Collection>(`/gallery/admin/collections/${managingPhotos.id}/`);
      setManagingPhotos(updated);
      load();
    } catch (e: any) { alert(e.message); }
  }

  async function handleDeletePhoto(photoId: number) {
    if (!confirm('Delete this photo?')) return;
    try {
      await apiAuthDelete(`/gallery/admin/photos/${photoId}/`);
      if (managingPhotos) {
        const updated = await apiAuthFetch<Collection>(`/gallery/admin/collections/${managingPhotos.id}/`);
        setManagingPhotos(updated);
      }
      load();
    } catch (e: any) { alert(e.message); }
  }

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1>Gallery Collections</h1>
        <button className={styles.addBtn} onClick={() => setIsCreating(true)}>
          <MdAdd size={20} /> New Collection
        </button>
      </div>

      <div className={styles.table}>
        <div className={styles.tableHeader}>
          <h2>All Collections ({collections.length})</h2>
        </div>
        <div className={styles.tableWrap}>
          {loading ? (
            <p className={styles.loading}>Loading collections...</p>
          ) : collections.length === 0 ? (
            <p className={styles.emptyState}>No collections found.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Cover</th>
                  <th>Collection Name</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Photos</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {collections.map((c) => (
                  <tr key={c.id}>
                    <td>
                      {c.cover_image
                        ? <img src={imgUrl(c.cover_image)} alt="" style={{ width: 48, height: 36, objectFit: 'cover', borderRadius: 6 }} />
                        : <span style={{ color: '#94a3b8', fontSize: '0.75rem' }}>No cover</span>}
                    </td>
                    <td style={{ fontWeight: 600 }}>{c.name}</td>
                    <td><span className={`${styles.badge} ${styles.blue}`}>{c.category || 'Uncategorized'}</span></td>
                    <td>{new Date(c.date).toLocaleDateString()}</td>
                    <td>{c.photos?.length || 0} items</td>
                    <td>
                      <div className={styles.actionBtns}>
                        <button className={`${styles.btnSm} ${styles.btnRead}`} title="Manage Photos" onClick={() => setManagingPhotos(c)}><MdImage size={16} /></button>
                        <button className={`${styles.btnSm} ${styles.btnEdit}`} title="Edit Info" onClick={() => { setEditing(c); setEditCoverFile(null); }}><MdEdit size={16} /></button>
                        <button className={`${styles.btnSm} ${styles.btnDelete}`} title="Delete" onClick={() => handleDeleteCollection(c.id)}><MdDelete size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* CREATE MODAL */}
      {isCreating && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h3>New Collection</h3>
            <form onSubmit={handleCreateCollection} className={styles.formGrid}>
              <div className={styles.formField + ' ' + styles.fullWidth}>
                <label>Collection Name</label>
                <input required value={newCollection.name} onChange={e => setNewCollection({...newCollection, name: e.target.value})} placeholder="e.g. Tuesday Service Highlights" />
              </div>
              <div className={styles.formField}>
                <label>Category</label>
                <input value={newCollection.category} onChange={e => setNewCollection({...newCollection, category: e.target.value})} placeholder="e.g. Fellowship" />
              </div>
              <div className={styles.formField}>
                <label>Date</label>
                <input type="date" required value={newCollection.date} onChange={e => setNewCollection({...newCollection, date: e.target.value})} />
              </div>
              <div className={styles.formField + ' ' + styles.fullWidth}>
                <label>Cover Image (optional)</label>
                <input type="file" accept="image/*" onChange={e => setNewCoverFile(e.target.files?.[0] || null)} />
              </div>
              <div className={`${styles.modalFooter} ${styles.fullWidth}`}>
                <button type="button" className={styles.btnCancel} onClick={() => setIsCreating(false)}>Cancel</button>
                <button type="submit" className={styles.btnSave}>Create Collection</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT MODAL */}
      {editing && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h3>Edit Collection</h3>
            <form onSubmit={handleUpdateCollection} className={styles.formGrid}>
              <div className={styles.formField + ' ' + styles.fullWidth}>
                <label>Collection Name</label>
                <input required value={editing.name} onChange={e => setEditing({...editing, name: e.target.value})} />
              </div>
              <div className={styles.formField}>
                <label>Category</label>
                <input value={editing.category} onChange={e => setEditing({...editing, category: e.target.value})} />
              </div>
              <div className={styles.formField}>
                <label>Date</label>
                <input type="date" required value={editing.date} onChange={e => setEditing({...editing, date: e.target.value})} />
              </div>
              <div className={styles.formField + ' ' + styles.fullWidth}>
                <label>Replace Cover Image (optional)</label>
                {editing.cover_image && !editCoverFile && (
                  <img src={imgUrl(editing.cover_image)} alt="" style={{ width: 80, height: 60, objectFit: 'cover', borderRadius: 6, marginBottom: 8 }} />
                )}
                <input type="file" accept="image/*" onChange={e => setEditCoverFile(e.target.files?.[0] || null)} />
              </div>
              <div className={`${styles.modalFooter} ${styles.fullWidth}`}>
                <button type="button" className={styles.btnCancel} onClick={() => setEditing(null)}>Cancel</button>
                <button type="submit" className={styles.btnSave}>Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PHOTO MANAGEMENT MODAL */}
      {managingPhotos && (
        <div className={styles.modalOverlay}>
          <div className={`${styles.modal}`} style={{ maxWidth: '800px' }}>
            <h3>Photos: {managingPhotos.name}</h3>

            <div style={{ marginBottom: '2rem', background: '#f8fafc', padding: '1.25rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
              <h4 style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>Upload New Photo</h4>
              <form onSubmit={handleAddPhoto} className={styles.formGrid}>
                <div className={styles.formField + ' ' + styles.fullWidth}>
                  <label>Select Photo</label>
                  <input id="photo-upload" type="file" required accept="image/*" onChange={e => setNewPhoto({...newPhoto, image: e.target.files?.[0] || null})} />
                </div>
                <div className={styles.formField}>
                  <label>Caption (Optional)</label>
                  <input value={newPhoto.caption} onChange={e => setNewPhoto({...newPhoto, caption: e.target.value})} />
                </div>
                <div className={styles.formField}>
                  <label>Order</label>
                  <input type="number" value={newPhoto.order} onChange={e => setNewPhoto({...newPhoto, order: parseInt(e.target.value) || 0})} />
                </div>
                <div className={`${styles.fullWidth}`} style={{ marginTop: '0.5rem' }}>
                  <button type="submit" className={styles.btnSave} disabled={!newPhoto.image}>Upload to Collection</button>
                </div>
              </form>
            </div>

            <h4 style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>Photos ({managingPhotos.photos.length})</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '1rem' }}>
              {managingPhotos.photos.map(p => (
                <div key={p.id} style={{ position: 'relative', borderRadius: '8px', overflow: 'hidden', border: '1px solid #eee' }}>
                  <img src={imgUrl(p.image)} alt={p.caption} style={{ width: '100%', height: '100px', objectFit: 'cover' }} />
                  <div style={{ padding: '0.5rem', fontSize: '0.7rem', background: '#fff' }}>
                    <div style={{ fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.caption || 'No caption'}</div>
                    <button
                      onClick={() => handleDeletePhoto(p.id)}
                      style={{ marginTop: '0.4rem', color: '#dc2626', background: 'none', border: 'none', fontSize: '0.7rem', fontWeight: 600, cursor: 'pointer' }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.modalFooter}>
              <button className={styles.btnCancel} onClick={() => setManagingPhotos(null)}>Done</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
