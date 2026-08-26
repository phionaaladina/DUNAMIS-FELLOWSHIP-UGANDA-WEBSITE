import { apiPost } from './api';

export interface AuthUser {
  id: number;
  username: string;
  email: string;
  full_name: string;
  role: 'superadmin' | 'admin' | 'editor';
  avatar?: string | null;
  can_manage_users?: boolean;
  can_view_logs?: boolean;
}

const TOKEN_KEY = 'dunamis_access';
const REFRESH_KEY = 'dunamis_refresh';
const USER_KEY = 'dunamis_user';

export function saveAuth(access: string, refresh: string, user: AuthUser) {
  localStorage.setItem(TOKEN_KEY, access);
  localStorage.setItem(REFRESH_KEY, refresh);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function getUser(): AuthUser | null {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem(USER_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function clearAuth() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_KEY);
  localStorage.removeItem(USER_KEY);
}

export function updateStoredUser(patch: Partial<AuthUser>) {
  const current = getUser();
  if (!current) return;
  localStorage.setItem(USER_KEY, JSON.stringify({ ...current, ...patch }));
}

export async function login(username: string, password: string): Promise<AuthUser> {
  const data = await apiPost<{ access: string; refresh: string; user: AuthUser }>(
    '/auth/login/',
    { username, password }
  );
  saveAuth(data.access, data.refresh, data.user);
  return data.user;
}

export function isSuperAdmin(user: AuthUser | null) {
  return user?.role === 'superadmin';
}

export function isAdmin(user: AuthUser | null) {
  return user?.role === 'superadmin' || user?.role === 'admin';
}

export function canManageUsers(user: AuthUser | null) {
  return isSuperAdmin(user) || !!user?.can_manage_users;
}

export function canViewLogs(user: AuthUser | null) {
  return isAdmin(user) || !!user?.can_view_logs;
}

export async function requestPasswordReset(email: string): Promise<{ detail: string }> {
  return await apiPost<{ detail: string }>('/auth/password-reset/', { email });
}

export async function resetPasswordSubmit(
  email: string,
  token: string,
  newPassword: string
): Promise<{ detail: string }> {
  return await apiPost<{ detail: string }>('/auth/password-reset/confirm/', {
    email,
    token,
    new_password: newPassword,
    confirm_password: newPassword,
  });
}

