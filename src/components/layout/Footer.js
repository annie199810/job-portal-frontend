import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', padding: '48px 0 24px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 40, marginBottom: 40 }}>
          <div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 24, color: 'var(--accent)', marginBottom: 12 }}>
              Job<span style={{ color: 'var(--accent-2)' }}>Sphere</span>
            </div>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              Connecting talent with opportunity. Find your dream job or hire the perfect candidate.
            </p>
          </div>
          <div>
            <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, color: 'var(--text-primary)' }}>For Job Seekers</h4>
            {[['Browse Jobs', '/jobs'], ['Create Profile', '/register'], ['Saved Jobs', '/saved-jobs'], ['Applications', '/my-applications']].map(([label, to]) => (
              <Link key={to} to={to} style={{ display: 'block', fontSize: 14, color: 'var(--text-secondary)', marginBottom: 8, transition: 'var(--transition)' }}
                onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}
              >{label}</Link>
            ))}
          </div>
          <div>
            <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, color: 'var(--text-primary)' }}>For Employers</h4>
            {[['Post a Job', '/post-job'], ['Browse Candidates', '/jobs'], ['Employer Dashboard', '/dashboard/employer'], ['Register as Employer', '/register']].map(([label, to]) => (
              <Link key={to} to={to} style={{ display: 'block', fontSize: 14, color: 'var(--text-secondary)', marginBottom: 8, transition: 'var(--transition)' }}
                onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}
              >{label}</Link>
            ))}
          </div>
          <div>
            <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, color: 'var(--text-primary)' }}>Company</h4>
            {[['About Us', '/about'], ['Contact', '/contact'], ['Privacy Policy', '/'], ['Terms of Service', '/']].map(([label, to]) => (
              <Link key={label} to={to} style={{ display: 'block', fontSize: 14, color: 'var(--text-secondary)', marginBottom: 8, transition: 'var(--transition)' }}
                onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}
              >{label}</Link>
            ))}
          </div>
        </div>
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>© 2026 JobSphere. All rights reserved.</p>
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Built with ❤️ using MERN Stack</p>
        </div>
      </div>
    </footer>
  );
}
