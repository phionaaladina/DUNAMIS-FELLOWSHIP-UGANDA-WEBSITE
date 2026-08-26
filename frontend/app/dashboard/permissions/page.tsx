'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiAuthFetch, apiAuthPatch } from '@/lib/api';
import { getUser, isSuperAdmin } from '@/lib/auth';
import styles from '../dashboard.module.css';

interface RolePermission {
  id: number;
  role: 'admin' | 'editor';
  module: string;
  can_view: boolean;
  can_add: boolean;
  can_edit: boolean;
  can_delete: boolean;
}

const MODULE_LABELS: Record<string, string> = {
  sermons: 'Sermons',
  gallery: 'Gallery',
  events: 'Events',
  blog: 'Blog',
  testimonies: 'Testimonies',
  messages: 'Messages',
  donations: 'Partnerships',
  subscribers: 'Subscribers',
  users: 'Users',
  logs: 'Activity Logs',
};

const MODULE_ORDER = Object.keys(MODULE_LABELS);
const ACTIONS: { key: keyof RolePermission; label: string }[] = [
  { key: 'can_view', label: 'View' },
  { key: 'can_add', label: 'Add' },
  { key: 'can_edit', label: 'Edit' },
  { key: 'can_delete', label: 'Delete' },
];

export default function PermissionsPage() {
  const router = useRouter();
  const [rows, setRows] = useState<RolePermission[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<number | null>(null);

  useEffect(() => {
    const u = getUser();
    if (!isSuperAdmin(u)) {
      router.push('/dashboard');
      return;
    }
    apiAuthFetch<RolePermission[]>('/auth/role-permissions/')
      .then(setRows)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [router]);

  async function toggle(row: RolePermission, key: keyof RolePermission) {
    const nextValue = !row[key];
    setRows((prev) => prev.map((r) => (r.id === row.id ? { ...r, [key]: nextValue } : r)));
    setSavingId(row.id);
    try {
      await apiAuthPatch(`/auth/role-permissions/${row.id}/`, { [key]: nextValue });
    } catch (e: unknown) {
      // Revert on failure
      setRows((prev) => prev.map((r) => (r.id === row.id ? { ...r, [key]: !nextValue } : r)));
      alert((e as Error).message);
    } finally {
      setSavingId(null);
    }
  }

  const byModuleAndRole = (module: string, role: 'admin' | 'editor') =>
    rows.find((r) => r.module === module && r.role === role);

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1>Permissions</h1>
      </div>
      <p style={{ color: '#6b7280', fontSize: '0.85rem', marginBottom: '1rem', maxWidth: '640px' }}>
        Control what Admin and Editor accounts can do in each section. Super Admin always has full access
        and isn&apos;t shown here — it can&apos;t be restricted. Granting access to the <strong>Users</strong> module
        lets that role manage other accounts too — but even then, only a Super Admin can assign the
        Super Admin role or touch a Super Admin account.
      </p>

      <div className={styles.table}>
        <div className={styles.tableHeader}>
          <h2>Role Permission Matrix</h2>
        </div>
        <div className={styles.tableWrap}>
          {loading ? (
            <p className={styles.loading}>Loading...</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th rowSpan={2} style={{ verticalAlign: 'bottom' }}>Module</th>
                  <th colSpan={4} style={{ textAlign: 'center' }}>Admin</th>
                  <th colSpan={4} style={{ textAlign: 'center' }}>Editor</th>
                </tr>
                <tr>
                  {ACTIONS.map((a) => <th key={`admin-${a.key}`} style={{ textAlign: 'center' }}>{a.label}</th>)}
                  {ACTIONS.map((a) => <th key={`editor-${a.key}`} style={{ textAlign: 'center' }}>{a.label}</th>)}
                </tr>
              </thead>
              <tbody>
                {MODULE_ORDER.map((module) => {
                  const adminRow = byModuleAndRole(module, 'admin');
                  const editorRow = byModuleAndRole(module, 'editor');
                  return (
                    <tr key={module}>
                      <td>{MODULE_LABELS[module]}</td>
                      {ACTIONS.map((a) => (
                        <td key={`admin-${module}-${a.key}`} style={{ textAlign: 'center' }}>
                          {adminRow && (
                            <input
                              type="checkbox"
                              checked={!!adminRow[a.key]}
                              disabled={savingId === adminRow.id}
                              onChange={() => toggle(adminRow, a.key)}
                            />
                          )}
                        </td>
                      ))}
                      {ACTIONS.map((a) => (
                        <td key={`editor-${module}-${a.key}`} style={{ textAlign: 'center' }}>
                          {editorRow && (
                            <input
                              type="checkbox"
                              checked={!!editorRow[a.key]}
                              disabled={savingId === editorRow.id}
                              onChange={() => toggle(editorRow, a.key)}
                            />
                          )}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
