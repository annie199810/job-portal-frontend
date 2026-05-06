import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const statusColors = {
  pending: 'warning', reviewing: 'info', shortlisted: 'primary',
  interview: 'primary', offered: 'success', rejected: 'danger', withdrawn: 'gray'
};

const statusIcons = {
  pending: '⏳', reviewing: '👀', shortlisted: '⭐',
  interview: '🎙️', offered: '🎉', rejected: '❌', withdrawn: '↩️'
};

export default function MyApplications() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    axios.get(`${API}/applications/my-applications`)
      .then(r => setApps(r.data))
      .catch(() => toast.error('Failed to load applications'))
      .finally(() => setLoading(false));
  }, []);

  const handleWithdraw = async (appId) => {
    if (!window.confirm('Are you sure you want to withdraw this application?')) return;
    try {
      await axios.put(`${API}/applications/${appId}/withdraw`);
      setApps(prev => prev.map(a => a._id === appId ? { ...a, status: 'withdrawn' } : a));
      toast.success('Application withdrawn');
    } catch { toast.error('Failed to withdraw'); }
  };

  const filtered = filter === 'all' ? apps : apps.filter(a => a.status === filter);

  if (loading) return <div className="loading-spinner"><div className="spinner" /></div>;

  return (
    <div className="container" style={{ padding: '40px 24px' }}>
      <h1 style={{ fontSize: 28, marginBottom: 8 }}>📋 My Applications</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>{apps.length} total applications</p>

      {/* Stats */}
      <div className="grid-4" style={{ marginBottom: 32 }}>
        {[
          { label: 'Total', count: apps.length, color: 'var(--accent)' },
          { label: 'Shortlisted', count: apps.filter(a => a.status === 'shortlisted').length, color: 'var(--accent)' },
          { label: 'Interviews', count: apps.filter(a => a.status === 'interview').length, color: 'var(--warning)' },
          { label: 'Offered', count: apps.filter(a => a.status === 'offered').length, color: 'var(--success)' },
        ].map(({ label, count, color }) => (
          <div key={label} className="card" style={{ textAlign: 'center', padding: 20 }}>
            <div style={{ fontSize: 28, fontWeight: 800, color, fontFamily: 'Syne, sans-serif' }}>{count}</div>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 500 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
        {['all', 'pending', 'reviewing', 'shortlisted', 'interview', 'offered', 'rejected'].map(s => (
          <button key={s} onClick={() => setFilter(s)} style={{
            padding: '6px 16px', borderRadius: 20, border: '1.5px solid var(--border)',
            background: filter === s ? 'var(--accent)' : 'var(--bg-hover)',
            color: filter === s ? 'white' : 'var(--text-secondary)',
            fontSize: 13, fontWeight: 600, cursor: 'pointer', textTransform: 'capitalize',
            fontFamily: 'DM Sans, sans-serif'
          }}>{s === 'all' ? 'All' : `${statusIcons[s]} ${s}`}</button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <div style={{ fontSize: 64 }}>📋</div>
          <h3>No applications found</h3>
          <p>Start applying to jobs that interest you!</p>
          <Link to="/jobs" className="btn btn-primary" style={{ marginTop: 16 }}>Browse Jobs</Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {filtered.map(app => (
            <div key={app._id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8, flexWrap: 'wrap' }}>
                    <h3 style={{ fontSize: 18, fontFamily: 'Syne, sans-serif' }}>{app.job?.title || 'Job Removed'}</h3>
                    <span className={`badge badge-${statusColors[app.status]}`}>
                      {statusIcons[app.status]} {app.status}
                    </span>
                  </div>
                  <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 8 }}>
                    {app.job?.companyName} · {app.job?.location} · {app.job?.jobType}
                  </p>
                  <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                    Applied: {new Date(app.createdAt).toLocaleDateString()}
                  </p>

                  {/* Interview details */}
                  {app.status === 'interview' && app.interviewDate && (
                    <div style={{ marginTop: 12, padding: '12px 16px', background: 'var(--accent-light)', borderRadius: 10 }}>
                      <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--accent)' }}>🎙️ Interview Scheduled</p>
                      <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                        {new Date(app.interviewDate).toLocaleString()} · {app.interviewMode}
                      </p>
                      {app.interviewLink && <a href={app.interviewLink} target="_blank" rel="noopener noreferrer" style={{ fontSize: 13, color: 'var(--accent)' }}>Join Interview →</a>}
                    </div>
                  )}

                  {/* Employer note */}
                  {app.employerNote && (
                    <div style={{ marginTop: 10, padding: '10px 14px', background: 'var(--bg-hover)', borderRadius: 8 }}>
                      <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>💬 <strong>Employer Note:</strong> {app.employerNote}</p>
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                  {app.job?._id && <Link to={`/jobs/${app.job._id}`} className="btn btn-outline" style={{ padding: '6px 14px', fontSize: 13 }}>View Job</Link>}
                  {!['withdrawn', 'rejected', 'offered'].includes(app.status) && (
                    <button onClick={() => handleWithdraw(app._id)} className="btn btn-danger" style={{ padding: '6px 14px', fontSize: 13 }}>Withdraw</button>
                  )}
                </div>
              </div>

              {/* Status Timeline */}
              {app.statusHistory?.length > 0 && (
                <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--border)' }}>
                  <p style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 10 }}>APPLICATION TIMELINE</p>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {app.statusHistory.map((h, i) => (
                      <div key={i} style={{ fontSize: 12, padding: '4px 10px', borderRadius: 6, background: 'var(--bg-hover)', color: 'var(--text-secondary)' }}>
                        {statusIcons[h.status]} {h.status} · {new Date(h.changedAt).toLocaleDateString()}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
