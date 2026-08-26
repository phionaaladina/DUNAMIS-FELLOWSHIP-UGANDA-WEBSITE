'use client';
import { useState, useEffect, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { login, requestPasswordReset, resetPasswordSubmit } from '@/lib/auth';
import styles from './login.module.css';

type ViewMode = 'login' | 'forgot' | 'reset';

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<ViewMode>('login');

  // Login states
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // Password reset states
  const [resetEmail, setResetEmail] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [newPassword, setNewPassword] = useState('');

  // UI feedback states
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  // Supports the one-click "set your password" link emailed to new/reset
  // users: /dashboard/login?email=...&token=... jumps straight to the
  // reset-password form with both fields pre-filled.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const email = params.get('email');
    const token = params.get('token');
    if (email && token) {
      setResetEmail(email);
      setResetToken(token);
      setMode('reset');
    }
  }, []);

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
      setSuccess(res.detail || 'Reset instructions have been sent to your email.');
      setTimeout(() => switchMode('reset'), 1500);
    } catch (err: any) {
      setError(err?.message || 'Failed to request password reset. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  async function handleResetSubmit(e: FormEvent) {
    e.preventDefault();
    resetState();
    setLoading(true);
    try {
      const res = await resetPasswordSubmit(resetEmail, resetToken, newPassword);
      setSuccess(res.detail || 'Password reset successful! Redirecting to login...');
      setTimeout(() => {
        setPassword('');
        switchMode('login');
      }, 2000);
    } catch (err: any) {
      // Show the exact error from the backend so we know what went wrong
      setError(err?.message || 'Failed to reset password. Please try again.');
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
          {mode === 'login' && 'Admin Portal'}
          {mode === 'forgot' && 'Reset Password'}
          {mode === 'reset' && 'Set New Password'}
        </h1>
        <p className={styles.subtitle}>
          {mode === 'login' && 'Sign in to manage your church content'}
          {mode === 'forgot' && 'Enter your registered email address to receive a reset token'}
          {mode === 'reset' && 'Enter the token from your reset email and a new password'}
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
              {loading ? 'Sending token...' : 'Send Reset Link'}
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

        {/* RESET PASSWORD SUBMIT MODE */}
        {mode === 'reset' && (
          <form onSubmit={handleResetSubmit} className={styles.form}>
            <div className={styles.field}>
              <label htmlFor="resetEmail">Email Address</label>
              <input
                id="resetEmail"
                type="email"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                placeholder="Enter your registered email"
                required
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="resetToken">Reset Token</label>
              <input
                id="resetToken"
                type="text"
                value={resetToken}
                onChange={(e) => setResetToken(e.target.value)}
                placeholder="Paste your reset token"
                required
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="newPassword">New Password</label>
              <input
                id="newPassword"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password (min. 6 characters)"
                required
                minLength={6}
              />
            </div>
            {error && <p className={styles.error}>{error}</p>}
            {success && <p className={styles.success}>{success}</p>}
            <button type="submit" className={styles.btn} disabled={loading}>
              {loading ? 'Resetting password...' : 'Update Password'}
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
