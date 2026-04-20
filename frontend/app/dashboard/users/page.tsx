'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { MdManageAccounts, MdDelete } from 'react-icons/md';
import { apiAuthFetch, apiAuthPost, apiAuthPatch, apiAuthDelete } from '@/lib/api';
import { getUser, isSuperAdmin } from '@/lib/auth';
import styles from '../dashboard.module.css';

interface AdminUser {
  id: number;
  username: string;
  email: string;
  full_name: string;
  role: string;
  is_active: boolean;
  date_joined: string;
}

const EMPTY = { username: '', email: '', first_name: '', last_name: '', password: '', role: 'admin' };

export default function UsersPage() {
  const router = useRouter();
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState<typeof EMPTY>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [roleModal, setRoleModal] = useState<AdminUser | null>(null);
  const [newRole, setNewRole] = useState('');

  useEffect(() => {
    const u = getUser();
    if (!isSuperAdmin(u)) {
      router.push('/dashboard');
      return;
    }
    load();
  }, [router]);

  function load() {
    apiAuthFetch<AdminUser[]>('/auth/users/')
      .then(setUsers)
      .catch(console.error)
      .finally(() => setLoading(false));
  }

  async function handleCreate() {
    setSaving(true);
    try {
      await apiAuthPost('/auth/users/create/', form);
      setModal(false);
      setForm(EMPTY);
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
                      <div className={styles.actionBtns}>
                        <button className={`${styles.btnSm} ${styles.btnRole}`} title="Change Role" onClick={() => { setRoleModal(u); setNewRole(u.role); }}><MdManageAccounts size={17} /></button>
                        <button className={`${styles.btnSm} ${styles.btnDelete}`} title="Delete" onClick={() => handleDelete(u.id)}><MdDelete size={16} /></button>
                      </div>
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
                <label>Password</label>
                <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
              </div>
              <div className={styles.formField}>
                <label>Role</label>
                <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                  <option value="editor">Editor</option>
                  <option value="admin">Admin</option>
                  <option value="superadmin">Super Admin</option>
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
                <option value="superadmin">Super Admin</option>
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
