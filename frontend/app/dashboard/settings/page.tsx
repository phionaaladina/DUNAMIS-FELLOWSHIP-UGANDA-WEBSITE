'use client';
import { useEffect, useRef, useState } from 'react';
import { apiAuthFetch, apiAuthPutFile, apiAuthPost } from '@/lib/api';
import { getUser, updateStoredUser } from '@/lib/auth';
import { compressImage } from '@/lib/image';
import styles from '../dashboard.module.css';

interface MeProfile {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  full_name: string;
  role: string;
  avatar: string | null;
}

export default function SettingsPage() {
  const [profile, setProfile] = useState<MeProfile | null>(null);
  const [form, setForm] = useState({ first_name: '', last_name: '', email: '' });
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [compressingAvatar, setCompressingAvatar] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [pwForm, setPwForm] = useState({ current_password: '', new_password: '', confirm_password: '' });
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordSaved, setPasswordSaved] = useState(false);

  useEffect(() => {
    apiAuthFetch<MeProfile>('/auth/me/').then((data) => {
      setProfile(data);
      setForm({ first_name: data.first_name, last_name: data.last_name, email: data.email });
    }).catch(console.error);
  }, []);

  async function handleAvatarChange(file: File | null) {
    if (!file) { setAvatarFile(null); return; }
    setCompressingAvatar(true);
    try {
      const compressed = await compressImage(file, 800, 0.85);
      setAvatarFile(compressed);
      setAvatarPreview(URL.createObjectURL(compressed));
    } finally {
      setCompressingAvatar(false);
    }
  }

  async function handleProfileSave() {
    setSavingProfile(true);
    setProfileSaved(false);
    try {
      const fd = new FormData();
      fd.append('first_name', form.first_name);
      fd.append('last_name', form.last_name);
      fd.append('email', form.email);
      if (avatarFile) fd.append('avatar', avatarFile);
      const updated = await apiAuthPutFile<MeProfile>('/auth/me/', fd);
      setProfile(updated);
      setAvatarFile(null);
      updateStoredUser({ full_name: updated.full_name, avatar: updated.avatar, email: updated.email });
      setProfileSaved(true);
      // Refresh the sidebar (it reads the cached user on mount only) after
      // a brief pause so the "Saved!" confirmation is actually visible.
      setTimeout(() => window.location.reload(), 700);
    } catch (e: unknown) {
      alert((e as Error).message);
    } finally {
      setSavingProfile(false);
    }
  }

  async function handlePasswordSave() {
    if (pwForm.new_password !== pwForm.confirm_password) {
      alert('New password and confirmation do not match.');
      return;
    }
    setSavingPassword(true);
    setPasswordSaved(false);
    try {
      await apiAuthPost('/auth/me/change-password/', pwForm);
      setPwForm({ current_password: '', new_password: '', confirm_password: '' });
      setPasswordSaved(true);
      setTimeout(() => setPasswordSaved(false), 2500);
    } catch (e: unknown) {
      alert((e as Error).message);
    } finally {
      setSavingPassword(false);
    }
  }

  const user = getUser();
  const initials = (profile?.full_name || user?.full_name || '?').slice(0, 1).toUpperCase();

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1>Settings</h1>
      </div>

      <div className={styles.table} style={{ marginBottom: '1.5rem' }}>
        <div className={styles.tableHeader}>
          <h2>Profile</h2>
        </div>
        <div style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
            {avatarPreview || profile?.avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={avatarPreview || profile?.avatar || ''}
                alt="Avatar"
                style={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover' }}
              />
            ) : (
              <div className={styles.avatar} style={{ width: 64, height: 64, fontSize: '1.5rem' }}>
                {initials}
              </div>
            )}
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => handleAvatarChange(e.target.files?.[0] ?? null)}
              />
              <p style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
                {compressingAvatar ? 'Preparing image...' : 'JPG or PNG, square images look best.'}
              </p>
            </div>
          </div>

          <div className={styles.formGrid}>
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
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '1rem' }}>
            <button className={styles.btnSave} onClick={handleProfileSave} disabled={savingProfile}>
              {savingProfile ? 'Saving...' : 'Save Profile'}
            </button>
            {profileSaved && <span style={{ color: '#16a34a', fontSize: '0.85rem' }}>Saved!</span>}
          </div>
        </div>
      </div>

      <div className={styles.table}>
        <div className={styles.tableHeader}>
          <h2>Change Password</h2>
        </div>
        <div style={{ padding: '1.25rem' }}>
          <div className={styles.formGrid}>
            <div className={`${styles.formField} ${styles.fullWidth}`}>
              <label>Current Password</label>
              <input
                type="password"
                value={pwForm.current_password}
                onChange={(e) => setPwForm({ ...pwForm, current_password: e.target.value })}
              />
            </div>
            <div className={styles.formField}>
              <label>New Password</label>
              <input
                type="password"
                value={pwForm.new_password}
                onChange={(e) => setPwForm({ ...pwForm, new_password: e.target.value })}
              />
            </div>
            <div className={styles.formField}>
              <label>Confirm New Password</label>
              <input
                type="password"
                value={pwForm.confirm_password}
                onChange={(e) => setPwForm({ ...pwForm, confirm_password: e.target.value })}
              />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '1rem' }}>
            <button className={styles.btnSave} onClick={handlePasswordSave} disabled={savingPassword}>
              {savingPassword ? 'Saving...' : 'Update Password'}
            </button>
            {passwordSaved && <span style={{ color: '#16a34a', fontSize: '0.85rem' }}>Password updated!</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
