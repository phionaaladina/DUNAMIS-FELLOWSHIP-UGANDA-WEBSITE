'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { MdManageAccounts, MdDelete, MdEdit, MdMarkEmailRead, MdBlock, MdCheckCircle } from 'react-icons/md';
import { apiAuthFetch, apiAuthPost, apiAuthPatch, apiAuthDelete } from '@/lib/api';
import { getUser, isSuperAdmin, canManageUsers } from '@/lib/auth';
import styles from '../dashboard.module.css';

interface AdminUser {
  id: number;
  username: string;
  email: string;
  full_name: string;
  first_name: string;
  last_name: string;
  role: string;
  is_active: boolean;
  date_joined: string;
}

const EMPTY = { username: '', email: '', first_name: '', last_name: '', role: 'admin' };
const EMPTY_DETAILS = { first_name: '', last_name: '', email: '' };

export default function UsersPage() {
  const router = useRouter();
  const currentUser = getUser();
  const iAmSuperAdmin = isSuperAdmin(currentUser);

  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState<typeof EMPTY>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [roleModal, setRoleModal] = useState<AdminUser | null>(null);
  const [newRole, setNewRole] = useState('');
  const [editModal, setEditModal] = useState<AdminUser | null>(null);
  const [editForm, setEditForm] = useState(EMPTY_DETAILS);

  useEffect(() => {
    if (!canManageUsers(currentUser)) {
      router.push('/dashboard');
      return;
    }
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  function load() {
    apiAuthFetch<AdminUser[]>('/auth/users/')
      .then(setUsers)
      .catch(console.error)
      .finally(() => setLoading(false));
  }

  // A non-superadmin with delegated 'users' access can't touch a Super Admin account.
  function canTouch(u: AdminUser) {
    return iAmSuperAdmin || u.role !== 'superadmin';
  }

  async function handleCreate() {
    setSaving(true);
    try {
      const created = await apiAuthPost<AdminUser & { email_sent: boolean }>('/auth/users/create/', form);
      setModal(false);
      setForm(EMPTY);
      load();
      if (!created.email_sent) {
        alert('User created, but the welcome email failed to send. Check the Activity Log for details, then use "Reset & Email New Password" once the issue is fixed.');
      }
    } catch (e: unknown) {
      alert((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function handleEditSave() {
    if (!editModal) return;
    setSaving(true);
    try {
      await apiAuthPatch(`/auth/users/${editModal.id}/`, editForm);
      setEditModal(null);
      load();
    } catch (e: unknown) {
      alert((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function handleRoleUpdate() {
    if (!roleModal) return;
    setSaving(true);
    try {
      await apiAuthPatch(`/auth/users/${roleModal.id}/role/`, { role: newRole });
      setRoleModal(null);
      load();
    } catch (e: unknown) {
      alert((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function handleToggleActive(u: AdminUser) {
    if (!confirm(`${u.is_active ? 'Deactivate' : 'Activate'} ${u.username}?`)) return;
    try {
      const updated = await apiAuthPatch<AdminUser>(`/auth/users/${u.id}/active/`, { is_active: !u.is_active });
      if (editModal?.id === u.id) setEditModal(updated);
      load();
    } catch (e: unknown) {
      alert((e as Error).message);
    }
  }

  async function handleResend(u: AdminUser) {
    try {
      const res = await apiAuthPatch<{ detail: string }>(`/auth/users/${u.id}/resend-credentials/`, {});
      alert(res.detail || 'Login email sent.');
    } catch (e: unknown) {
      alert((e as Error).message);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm('Delete this user? This cannot be undone.')) return;
    try {
      await apiAuthDelete(`/auth/users/${id}/delete/`);
      load();
    } catch (e: unknown) {
      alert((e as Error).message);
    }
  }

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1>User Management</h1>
        <button className={styles.addBtn} onClick={() => { setForm(EMPTY); setModal(true); }}>+ Add User</button>
      </div>

      <div className={styles.table}>
        <div className={styles.tableHeader}>
          <h2>Admin Users ({users.length})</h2>
        </div>
        <div className={styles.tableWrap}>
          {loading ? (
            <p className={styles.loading}>Loading...</p>
          ) : users.length === 0 ? (
            <p className={styles.emptyState}>No users yet.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Joined</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <td>{u.full_name || '—'}</td>
                    <td style={{ fontFamily: 'monospace' }}>{u.username}</td>
                    <td>{u.email}</td>
                    <td>
                      <span className={`${styles.badge} ${u.role === 'superadmin' ? styles.gold : u.role === 'admin' ? styles.blue : styles.green}`}>
                        {u.role === 'superadmin' ? 'Super Admin' : u.role === 'admin' ? 'Admin' : 'Editor'}
                      </span>
                    </td>
                    <td>
                      <span className={`${styles.badge} ${u.is_active ? styles.green : styles.red}`}>
                        {u.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td>{new Date(u.date_joined).toLocaleDateString()}</td>
                    <td>
                      {canTouch(u) ? (
                        <div className={styles.actionBtns}>
                          <button
                            className={styles.btnSm}
                            title="Edit Details"
                            onClick={() => {
                              setEditModal(u);
                              setEditForm({ first_name: u.first_name, last_name: u.last_name, email: u.email });
                            }}
                          ><MdEdit size={16} /></button>
                          <button className={`${styles.btnSm} ${styles.btnRole}`} title="Change Role" onClick={() => { setRoleModal(u); setNewRole(u.role); }}><MdManageAccounts size={17} /></button>
                          <button className={styles.btnSm} title="Reset & Email New Password" onClick={() => handleResend(u)}><MdMarkEmailRead size={16} /></button>
                          <button
                            className={styles.btnSm}
                            title={u.is_active ? 'Deactivate' : 'Activate'}
                            onClick={() => handleToggleActive(u)}
                            disabled={u.id === currentUser?.id}
                          >
                            {u.is_active ? <MdBlock size={16} /> : <MdCheckCircle size={16} />}
                          </button>
                          <button
                            className={`${styles.btnSm} ${styles.btnDelete}`}
                            title="Delete"
                            onClick={() => handleDelete(u.id)}
                            disabled={u.id === currentUser?.id}
                          ><MdDelete size={16} /></button>
                        </div>
                      ) : (
                        <span style={{ color: '#9ca3af', fontSize: '0.8rem' }}>Super Admin only</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Create User Modal */}
      {modal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h3>Create Admin User</h3>
            <p style={{ color: '#6b7280', fontSize: '0.85rem', marginTop: '-0.5rem', marginBottom: '1rem' }}>
              A temporary password is generated automatically and emailed directly to the new user, along with
              their username and role.
            </p>
            <div className={styles.formGrid}>
              <div className={styles.formField}>
                <label>Username</label>
                <input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
              </div>
              <div className={styles.formField}>
                <label>First Name</label>
                <input value={form.first_name} onChange={(e) => setForm({ ...form, first_name: e.target.value })} />
              </div>
              <div className={styles.formField}>
                <label>Last Name</label>
                <input value={form.last_name} onChange={(e) => setForm({ ...form, last_name: e.target.value })} />
              </div>
              <div className={`${styles.formField} ${styles.fullWidth}`}>
                <label>Email</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className={styles.formField}>
                <label>Role</label>
                <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                  <option value="editor">Editor</option>
                  <option value="admin">Admin</option>
                  {iAmSuperAdmin && <option value="superadmin">Super Admin</option>}
                </select>
              </div>
            </div>
            <div className={styles.modalFooter}>
              <button className={styles.btnCancel} onClick={() => setModal(false)}>Cancel</button>
              <button className={styles.btnSave} onClick={handleCreate} disabled={saving}>
                {saving ? 'Creating...' : 'Create User'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Details Modal */}
      {editModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h3>Edit {editModal.username}</h3>
            <div className={styles.formGrid}>
              <div className={styles.formField}>
                <label>First Name</label>
                <input value={editForm.first_name} onChange={(e) => setEditForm({ ...editForm, first_name: e.target.value })} />
              </div>
              <div className={styles.formField}>
                <label>Last Name</label>
                <input value={editForm.last_name} onChange={(e) => setEditForm({ ...editForm, last_name: e.target.value })} />
              </div>
              <div className={`${styles.formField} ${styles.fullWidth}`}>
                <label>Email</label>
                <input type="email" value={editForm.email} onChange={(e) => setEditForm({ ...editForm, email: e.target.value })} />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', margin: '1rem 0', paddingTop: '1rem', borderTop: '1px solid #e5e7eb' }}>
              <button
                type="button"
                className={styles.btnSm}
                onClick={() => handleResend(editModal)}
                disabled={editModal.id === currentUser?.id}
                title={editModal.id === currentUser?.id ? "Can't reset your own account this way — use Settings" : undefined}
              >
                Reset &amp; Email New Password
              </button>
              <button
                type="button"
                className={styles.btnSm}
                onClick={() => handleToggleActive(editModal)}
                disabled={editModal.id === currentUser?.id}
                title={editModal.id === currentUser?.id ? 'Cannot deactivate your own account' : undefined}
              >
                {editModal.is_active ? 'Deactivate Account' : 'Activate Account'}
              </button>
            </div>

            <div className={styles.modalFooter}>
              <button className={styles.btnCancel} onClick={() => setEditModal(null)}>Cancel</button>
              <button className={styles.btnSave} onClick={handleEditSave} disabled={saving}>
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Change Role Modal */}
      {roleModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h3>Change Role for {roleModal.username}</h3>
            <div className={styles.formField}>
              <label>Role</label>
              <select value={newRole} onChange={(e) => setNewRole(e.target.value)}>
                <option value="editor">Editor</option>
                <option value="admin">Admin</option>
                {iAmSuperAdmin && <option value="superadmin">Super Admin</option>}
              </select>
            </div>
            <div className={styles.modalFooter}>
              <button className={styles.btnCancel} onClick={() => setRoleModal(null)}>Cancel</button>
              <button className={styles.btnSave} onClick={handleRoleUpdate} disabled={saving}>
                {saving ? 'Saving...' : 'Update Role'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
