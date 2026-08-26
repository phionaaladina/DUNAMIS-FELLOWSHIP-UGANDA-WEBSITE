'use client';
import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { login, requestPasswordReset } from '@/lib/auth';
import styles from './login.module.css';

type ViewMode = 'login' | 'forgot';

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<ViewMode>('login');

  // Login states
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // Forgot-password state
  const [resetEmail, setResetEmail] = useState('');

  // UI feedback states
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  function resetState() {
    setError('');
    setSuccess('');
    setLoading(false);
  }

  function switchMode(newMode: ViewMode) {
    resetState();
    setMode(newMode);
  }

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    resetState();
    setLoading(true);
    try {
      await login(username, password);
      router.push('/dashboard');
    } catch {
      setError('Invalid username or password.');
    } finally {
      setLoading(false);
    }
  }

  async function handleForgot(e: FormEvent) {
    e.preventDefault();
    resetState();
    setLoading(true);
    try {
      const res = await requestPasswordReset(resetEmail);
      setSuccess(res.detail || 'If that email is registered, a new temporary password has been sent.');
    } catch (err: any) {
      setError(err?.message || 'Failed to request password reset. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.logo}>
          <Image src="/logo1r.png" alt="Dunamis Fellowship" width={160} height={64} className={styles.logoImg} />
        </div>
        <h1 className={styles.title}>
          {mode === 'login' ? 'Admin Portal' : 'Reset Password'}
        </h1>
        <p className={styles.subtitle}>
          {mode === 'login'
            ? 'Sign in to manage your church content'
            : 'Enter your registered email and we’ll send you a new temporary password'}
        </p>

        {/* LOGIN MODE */}
        {mode === 'login' && (
          <form onSubmit={handleLogin} className={styles.form}>
            <div className={styles.field}>
              <label htmlFor="username">Username / Email</label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username or email"
                required
                autoFocus
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                required
              />
            </div>
            <div className={styles.forgotWrapper}>
              <button
                type="button"
                className={styles.forgotLink}
                onClick={() => switchMode('forgot')}
              >
                Forgot Password?
              </button>
            </div>
            {error && <p className={styles.error}>{error}</p>}
            {success && <p className={styles.success}>{success}</p>}
            <button type="submit" className={styles.btn} disabled={loading}>
              {loading ? 'Logging in...' : 'Log In'}
            </button>
          </form>
        )}

        {/* FORGOT PASSWORD MODE */}
        {mode === 'forgot' && (
          <form onSubmit={handleForgot} className={styles.form}>
            <div className={styles.field}>
              <label htmlFor="resetEmail">Email Address</label>
              <input
                id="resetEmail"
                type="email"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                placeholder="Enter your registered email"
                required
                autoFocus
              />
            </div>
            {error && <p className={styles.error}>{error}</p>}
            {success && <p className={styles.success}>{success}</p>}
            <button type="submit" className={styles.btn} disabled={loading}>
              {loading ? 'Sending...' : 'Send New Password'}
            </button>
            <button
              type="button"
              className={styles.backBtn}
              onClick={() => switchMode('login')}
            >
              Back to Sign In
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
