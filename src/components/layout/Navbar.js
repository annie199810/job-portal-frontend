import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import toast from 'react-hot-toast';

const styles = {
  nav: { position: 'sticky', top: 0, zIndex: 1000, background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)', backdropFilter: 'blur(12px)' },
  inner: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', maxWidth: 1240, margin: '0 auto', height: 68 },
  logo: { fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 24, color: 'var(--accent)', letterSpacing: '-0.5px' },
  links: { display: 'flex', alignItems: 'center', gap: 8, listStyle: 'none' },
  right: { display: 'flex', alignItems: 'center', gap: 12 },
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const navLink = (to, label) => (
    <li key={to}>
      <Link to={to} style={{
        padding: '8px 14px', borderRadius: 8, fontSize: 14, fontWeight: 500,
        color: isActive(to) ? 'var(--accent)' : 'var(--text-secondary)',
        background: isActive(to) ? 'var(--accent-light)' : 'transparent',
        transition: 'var(--transition)', display: 'block'
      }}
        onMouseEnter={e => { if (!isActive(to)) e.target.style.color = 'var(--accent)'; }}
        onMouseLeave={e => { if (!isActive(to)) e.target.style.color = 'var(--text-secondary)'; }}
      >
        {label}
      </Link>
    </li>
  );

  const getDashboardLink = () => {
    if (!user) return null;
    const paths = { jobseeker: '/dashboard/jobseeker', employer: '/dashboard/employer', admin: '/dashboard/admin' };
    return paths[user.role];
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
    setDropdownOpen(false);
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.inner}>
        <Link to="/" style={styles.logo}>Job<span style={{ color: 'var(--accent-2)' }}>Sphere</span></Link>

        <ul style={styles.links}>
          {navLink('/', 'Home')}
          {navLink('/jobs', 'Browse Jobs')}
          {navLink('/about', 'About')}
          {navLink('/contact', 'Contact')}
        </ul>

        <div style={styles.right}>
          <button onClick={toggleTheme} style={{
            width: 40, height: 40, borderRadius: 10, border: '1.5px solid var(--border)',
            background: 'var(--bg-hover)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18, cursor: 'pointer', transition: 'var(--transition)'
          }}>
            {theme === 'light' ? '🌙' : '☀️'}
          </button>

          {!user ? (
            <>
              <Link to="/login" className="btn btn-outline" style={{ padding: '8px 18px', fontSize: 14 }}>Login</Link>
              <Link to="/register" className="btn btn-primary" style={{ padding: '8px 18px', fontSize: 14 }}>Get Started</Link>
            </>
          ) : (
            <div style={{ position: 'relative' }}>
              <button onClick={() => setDropdownOpen(!dropdownOpen)} style={{
                display: 'flex', alignItems: 'center', gap: 10, padding: '6px 14px 6px 6px',
                borderRadius: 10, border: '1.5px solid var(--border)', background: 'var(--bg-hover)',
                cursor: 'pointer', transition: 'var(--transition)'
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%', background: 'var(--accent)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white', fontWeight: 700, fontSize: 14, fontFamily: 'Syne, sans-serif'
                }}>
                  {user.name?.charAt(0).toUpperCase()}
                </div>
                <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{user.name?.split(' ')[0]}</span>
                <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>▼</span>
              </button>

              {dropdownOpen && (
                <div style={{
                  position: 'absolute', right: 0, top: '120%', background: 'var(--bg-card)',
                  border: '1px solid var(--border)', borderRadius: 12, padding: 8, minWidth: 200,
                  boxShadow: 'var(--shadow-lg)', zIndex: 100
                }}>
                  <div style={{ padding: '8px 12px', borderBottom: '1px solid var(--border)', marginBottom: 4 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>{user.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{user.role}</div>
                  </div>
                  {[
                    { to: getDashboardLink(), label: '📊 Dashboard' },
                    { to: '/profile', label: '👤 Profile' },
                    user.role === 'jobseeker' && { to: '/my-applications', label: '📋 My Applications' },
                    user.role === 'jobseeker' && { to: '/saved-jobs', label: '❤️ Saved Jobs' },
                    user.role === 'employer' && { to: '/post-job', label: '➕ Post a Job' },
                  ].filter(Boolean).map(item => (
                    <Link key={item.to} to={item.to} onClick={() => setDropdownOpen(false)} style={{
                      display: 'block', padding: '8px 12px', borderRadius: 8, fontSize: 14,
                      color: 'var(--text-primary)', transition: 'var(--transition)'
                    }}
                      onMouseEnter={e => e.target.style.background = 'var(--bg-hover)'}
                      onMouseLeave={e => e.target.style.background = 'transparent'}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <div style={{ borderTop: '1px solid var(--border)', marginTop: 4, paddingTop: 4 }}>
                    <button onClick={handleLogout} style={{
                      width: '100%', textAlign: 'left', padding: '8px 12px', borderRadius: 8,
                      fontSize: 14, color: 'var(--danger)', background: 'transparent', border: 'none',
                      cursor: 'pointer', transition: 'var(--transition)'
                    }}
                      onMouseEnter={e => e.target.style.background = '#fee2e2'}
                      onMouseLeave={e => e.target.style.background = 'transparent'}
                    >
                      🚪 Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
