'use client';
import { useEffect, useMemo, useState } from 'react';
import { MdEdit, MdDelete, MdAdd, MdImage, MdClose, MdCloudUpload, MdPhotoLibrary } from 'react-icons/md';
import { apiAuthFetch, apiAuthDelete, apiAuthPost, apiAuthPatch, API_BASE } from '@/lib/api';
import styles from '../dashboard.module.css';
import gStyles from './gallery.module.css';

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

function Dropzone({
  label,
  hint,
  multiple,
  onFiles,
}: {
  label: string;
  hint: string;
  multiple?: boolean;
  onFiles: (files: File[]) => void;
}) {
  return (
    <label className={gStyles.dropzone}>
      <input
        type="file"
        accept="image/*"
        multiple={multiple}
        onChange={(e) => onFiles(Array.from(e.target.files || []))}
      />
      <MdCloudUpload size={28} className={gStyles.dropzoneIcon} />
      <p className={gStyles.dropzoneText}>{label}</p>
      <p className={gStyles.dropzoneHint}>{hint}</p>
    </label>
  );
}

function FilePreviewGrid({ files, onRemove }: { files: File[]; onRemove: (index: number) => void }) {
  const urls = useMemo(() => files.map((f) => URL.createObjectURL(f)), [files]);
  useEffect(() => () => urls.forEach((u) => URL.revokeObjectURL(u)), [urls]);

  if (files.length === 0) return null;
  return (
    <div className={gStyles.previewGrid}>
      {files.map((f, i) => (
        <div key={`${f.name}-${i}`} className={gStyles.previewThumb}>
          <img src={urls[i]} alt={f.name} />
          <button type="button" className={gStyles.previewRemove} onClick={() => onRemove(i)} title="Remove">
            <MdClose size={13} />
          </button>
        </div>
      ))}
    </div>
  );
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
  const [newPhotoFiles, setNewPhotoFiles] = useState<File[]>([]);
  const [newPhotoCaption, setNewPhotoCaption] = useState('');
  const [uploadingPhotos, setUploadingPhotos] = useState(false);
  const [savingCollection, setSavingCollection] = useState(false);

  function load() {
    apiAuthFetch<Collection[]>('/gallery/admin/collections/')
      .then(setCollections)
      .catch(console.error)
      .finally(() => setLoading(false));
  }

  useEffect(() => { load(); }, []);

  async function handleCreateCollection(e: React.FormEvent) {
    e.preventDefault();
    setSavingCollection(true);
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
    } catch (e: unknown) { alert((e as Error).message); } finally { setSavingCollection(false); }
  }

  async function handleUpdateCollection(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSavingCollection(true);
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
    } catch (e: unknown) { alert((e as Error).message); } finally { setSavingCollection(false); }
  }

  async function handleDeleteCollection(id: number) {
    if (!confirm('Delete this collection and all its photos?')) return;
    try {
      await apiAuthDelete(`/gallery/admin/collections/${id}/`);
      load();
    } catch (e: unknown) { alert((e as Error).message); }
  }

  async function handleAddPhotos(e: React.FormEvent) {
    e.preventDefault();
    if (!managingPhotos || newPhotoFiles.length === 0) return;
    setUploadingPhotos(true);
    try {
      const startOrder = managingPhotos.photos.length;
      for (let i = 0; i < newPhotoFiles.length; i++) {
        const fd = new FormData();
        fd.append('image', newPhotoFiles[i]);
        fd.append('caption', newPhotoCaption);
        fd.append('order', String(startOrder + i));
        fd.append('collection', String(managingPhotos.id));
        await apiAuthPost('/gallery/admin/photos/', fd);
      }
      setNewPhotoFiles([]);
      setNewPhotoCaption('');
      const updated = await apiAuthFetch<Collection>(`/gallery/admin/collections/${managingPhotos.id}/`);
      setManagingPhotos(updated);
      load();
    } catch (e: unknown) { alert((e as Error).message); } finally { setUploadingPhotos(false); }
  }

  function removeSelectedFile(index: number) {
    setNewPhotoFiles((files) => files.filter((_, i) => i !== index));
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
    } catch (e: unknown) { alert((e as Error).message); }
  }

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1>Gallery Collections</h1>
        <button className={styles.addBtn} onClick={() => setIsCreating(true)}>
          <MdAdd size={20} /> New Collection
        </button>
      </div>

      {loading ? (
        <p className={styles.loading}>Loading collections...</p>
      ) : collections.length === 0 ? (
        <p className={styles.emptyState}>No collections yet. Create one to start uploading photos.</p>
      ) : (
        <div className={gStyles.grid}>
          {collections.map((c) => (
            <div key={c.id} className={gStyles.card}>
              <div className={gStyles.cardImageWrap}>
                {c.cover_image ? (
                  <img src={imgUrl(c.cover_image)} alt={c.name} className={gStyles.cardImage} />
                ) : (
                  <div className={gStyles.cardImagePlaceholder}><MdImage size={40} /></div>
                )}
                <span className={`${gStyles.cardBadge} ${gStyles.cardBadgeCategory}`}>{c.category || 'Uncategorized'}</span>
                <span className={`${gStyles.cardBadge} ${gStyles.cardBadgeCount}`}>
                  {c.photos?.length || 0} photo{c.photos?.length === 1 ? '' : 's'}
                </span>
                <div className={gStyles.cardActions}>
                  <button className={`${gStyles.cardActionBtn} ${gStyles.primary}`} title="Edit Info" onClick={() => { setEditing(c); setEditCoverFile(null); }}><MdEdit size={16} /></button>
                  <button className={`${gStyles.cardActionBtn} ${gStyles.danger}`} title="Delete" onClick={() => handleDeleteCollection(c.id)}><MdDelete size={16} /></button>
                </div>
              </div>
              <div className={gStyles.cardBody}>
                <h3 className={gStyles.cardTitle} title={c.name}>{c.name}</h3>
                <p className={gStyles.cardMeta}>{new Date(c.date).toLocaleDateString()}</p>
                <button className={gStyles.cardManageBtn} onClick={() => setManagingPhotos(c)}>
                  <MdPhotoLibrary size={16} /> Manage Photos
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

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
                <Dropzone
                  label={newCoverFile ? newCoverFile.name : 'Click to select a cover image'}
                  hint="JPG, PNG or WEBP"
                  onFiles={(files) => setNewCoverFile(files[0] || null)}
                />
              </div>
              <div className={`${styles.modalFooter} ${styles.fullWidth}`}>
                <button type="button" className={styles.btnCancel} onClick={() => setIsCreating(false)}>Cancel</button>
                <button type="submit" className={styles.btnSave} disabled={savingCollection}>
                  {savingCollection ? 'Creating...' : 'Create Collection'}
                </button>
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
                <Dropzone
                  label={editCoverFile ? editCoverFile.name : 'Click to replace cover image'}
                  hint="JPG, PNG or WEBP"
                  onFiles={(files) => setEditCoverFile(files[0] || null)}
                />
              </div>
              <div className={`${styles.modalFooter} ${styles.fullWidth}`}>
                <button type="button" className={styles.btnCancel} onClick={() => setEditing(null)}>Cancel</button>
                <button type="submit" className={styles.btnSave} disabled={savingCollection}>
                  {savingCollection ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PHOTO MANAGEMENT MODAL */}
      {managingPhotos && (
        <div className={styles.modalOverlay}>
          <div className={`${styles.modal}`} style={{ maxWidth: '820px' }}>
            <h3>Photos: {managingPhotos.name}</h3>

            <div className={gStyles.uploadPanel}>
              <h4 className={gStyles.sectionHeading}>Upload Photos</h4>
              <form onSubmit={handleAddPhotos}>
                <Dropzone
                  label="Click to select photos"
                  hint="Select multiple files at once — they'll all be added to this collection"
                  multiple
                  onFiles={(files) => setNewPhotoFiles((prev) => [...prev, ...files])}
                />
                <FilePreviewGrid files={newPhotoFiles} onRemove={removeSelectedFile} />
                <div className={styles.formField} style={{ marginTop: '0.9rem' }}>
                  <label>Caption (optional, applied to all selected)</label>
                  <input value={newPhotoCaption} onChange={e => setNewPhotoCaption(e.target.value)} />
                </div>
                <div style={{ marginTop: '0.75rem' }}>
                  <button type="submit" className={styles.btnSave} disabled={newPhotoFiles.length === 0 || uploadingPhotos}>
                    {uploadingPhotos
                      ? 'Uploading...'
                      : newPhotoFiles.length > 0
                        ? `Upload ${newPhotoFiles.length} Photo${newPhotoFiles.length !== 1 ? 's' : ''}`
                        : 'Upload'}
                  </button>
                </div>
              </form>
            </div>

            <h4 className={gStyles.sectionHeading}>Photos in this Collection ({managingPhotos.photos.length})</h4>
            {managingPhotos.photos.length === 0 ? (
              <p className={styles.emptyState}>No photos yet. Upload some above.</p>
            ) : (
              <div className={gStyles.photoGrid}>
                {managingPhotos.photos.map(p => (
                  <div key={p.id} className={gStyles.photoTile}>
                    <img src={imgUrl(p.image)} alt={p.caption} />
                    <button className={gStyles.photoTileRemove} onClick={() => handleDeletePhoto(p.id)} title="Remove photo">
                      <MdDelete size={14} />
                    </button>
                    <div className={gStyles.photoTileCaption}>{p.caption || 'No caption'}</div>
                  </div>
                ))}
              </div>
            )}

            <div className={styles.modalFooter}>
              <button className={styles.btnCancel} onClick={() => setManagingPhotos(null)}>Done</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
