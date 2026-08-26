'use client';
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  MdDashboard,
  MdVideoLibrary,
  MdCollections,
  MdEvent,
  MdArticle,
  MdFormatQuote,
  MdMail,
  MdVolunteerActivism,
  MdPeople,
  MdSupervisorAccount,
  MdAdminPanelSettings,
  MdHistory,
  MdSettings,
  MdLogout,
  MdMenu,
  MdClose,
  MdNotifications,
} from 'react-icons/md';
import { apiAuthFetch } from '@/lib/api';
import { getUser, clearAuth, isSuperAdmin, canManageUsers, canViewLogs, AuthUser } from '@/lib/auth';
import styles from './dashboard.module.css';

const NAV = [
  { href: '/dashboard', label: 'Overview', icon: MdDashboard },
  { href: '/dashboard/sermons', label: 'Sermons', icon: MdVideoLibrary },
  { href: '/dashboard/gallery', label: 'Gallery', icon: MdCollections },
  { href: '/dashboard/events', label: 'Events', icon: MdEvent },
  { href: '/dashboard/blog', label: 'Blog', icon: MdArticle },
  { href: '/dashboard/testimonies', label: 'Testimonies', icon: MdFormatQuote },
  { href: '/dashboard/messages', label: 'Messages', icon: MdMail },
  { href: '/dashboard/donations', label: 'Partnerships', icon: MdVolunteerActivism },
  { href: '/dashboard/subscribers', label: 'Subscribers', icon: MdPeople },
  { href: '/dashboard/settings', label: 'Settings', icon: MdSettings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifCount, setNotifCount] = useState(0);

  const isLoginPage = pathname === '/dashboard/login' || pathname === '/dashboard/login/';

  useEffect(() => {
    if (isLoginPage) return;
    const u = getUser();
    if (!u) {
      router.push('/dashboard/login');
    } else {
      setUser(u);
      // Simple notification check (e.g., total pending donations)
      apiAuthFetch<any[]>('/give/admin/')
        .then(res => {
          const pending = res.filter(d => d.status === 'Pending').length;
          setNotifCount(pending);
        })
        .catch(() => {});
    }
  }, [router, isLoginPage, pathname]);

  function handleLogout() {
    clearAuth();
    router.push('/dashboard/login');
  }

  if (isLoginPage) return <>{children}</>;
  if (!user) return null;

  const navItems = [
    ...NAV,
    ...(canViewLogs(user) ? [{ href: '/dashboard/activity', label: 'Activity Log', icon: MdHistory }] : []),
    ...(canManageUsers(user) ? [{ href: '/dashboard/users', label: 'Users', icon: MdSupervisorAccount }] : []),
    ...(isSuperAdmin(user) ? [{ href: '/dashboard/permissions', label: 'Permissions', icon: MdAdminPanelSettings }] : []),
  ];

  return (
    <div className={styles.layout}>
      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.open : ''}`}>
        <div className={styles.sidebarHeader}>
          <div className={styles.brand}>
            <Image src="/logo1r.png" alt="Dunamis" width={130} height={42} className={styles.brandLogo} />
          </div>
          <button className={styles.closeBtn} onClick={() => setSidebarOpen(false)}>
            <MdClose size={22} />
          </button>
        </div>
        <div className={styles.userInfo} style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
          {user.avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={user.avatar} alt="" style={{ width: 38, height: 38, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />
          ) : (
            <div className={styles.avatar}>{(user.full_name || user.username).slice(0, 1).toUpperCase()}</div>
          )}
          <div>
            <p className={styles.userName}>{user.full_name || user.username}</p>
            <span className={`${styles.roleBadge} ${styles[user.role]}`}>
              {user.role === 'superadmin' ? 'Super Admin' : user.role === 'admin' ? 'Admin' : 'Editor'}
            </span>
          </div>
        </div>
        <nav className={styles.nav}>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navItem} ${pathname === item.href || pathname === item.href + '/' ? styles.active : ''}`}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon size={18} className={styles.navIcon} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <button onClick={handleLogout} className={styles.logoutBtn}>
          <MdLogout size={16} />
          Sign Out
        </button>
      </aside>
      {sidebarOpen && <div className={styles.overlay} onClick={() => setSidebarOpen(false)} />}
      <main className={styles.main}>
        <header className={styles.topbar}>
          <div className={styles.topbarLeft}>
            <button className={styles.menuBtn} onClick={() => setSidebarOpen(true)}>
              <MdMenu size={24} />
            </button>
            <h2 className={styles.pageTitle}>
              {navItems.find((n) => n.href === pathname || pathname === n.href + '/')?.label || 'Dashboard'}
            </h2>
          </div>
          
          <div className={styles.topbarActions}>
            <Link href="/" className={styles.visitSiteLink} target="_blank">
              Visit Website ↗
            </Link>
            <div className={styles.notifWrapper}>
              <MdNotifications size={24} className={styles.notifIcon} onClick={() => router.push('/dashboard/donations')} />
              {notifCount > 0 && <span className={styles.notifBadge}>{notifCount}</span>}
            </div>
            <div className={styles.topbarUser}>
              <span>{user.full_name || user.username}</span>
            </div>
          </div>
        </header>
        <div className={styles.content}>{children}</div>
      </main>
    </div>
  );
}
