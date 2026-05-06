import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('overview');

  useEffect(() => {
    Promise.all([
      axios.get(`${API}/admin/stats`),
      axios.get(`${API}/admin/users`),
      axios.get(`${API}/admin/jobs`),
      axios.get(`${API}/admin/contacts`)
    ]).then(([statsRes, usersRes, jobsRes, contactsRes]) => {
      setStats(statsRes.data);
      setUsers(usersRes.data.users);
      setJobs(jobsRes.data.jobs);
      setContacts(contactsRes.data);
    }).finally(() => setLoading(false));
  }, []);

  const toggleUser = async (id) => {
    try {
      const { data } = await axios.put(`${API}/admin/users/${id}/toggle`);
      setUsers(prev => prev.map(u => u._id === id ? { ...u, isActive: data.isActive } : u));
      toast.success(data.message);
    } catch { toast.error('Failed'); }
  };

  const toggleFeatured = async (id) => {
    try {
      const { data } = await axios.put(`${API}/admin/jobs/${id}/feature`);
      setJobs(prev => prev.map(j => j._id === id ? { ...j, isFeatured: data.isFeatured } : j));
      toast.success(data.message);
    } catch { toast.error('Failed'); }
  };

  if (loading) return <div className="loading-spinner"><div className="spinner" /></div>;

  const tabs = ['overview', 'users', 'jobs', 'contacts'];

  return (
    <div className="container" style={{ padding: '40px 24px' }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, marginBottom: 4 }}>🛡️ Admin Dashboard</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Manage the entire platform</p>
      </div>

      {/* Tab Nav */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 32, borderBottom: '2px solid var(--border)', paddingBottom: 0 }}>
        {tabs.map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            padding: '10px 20px', border: 'none', background: 'none',
            fontWeight: 600, fontSize: 14, cursor: 'pointer', textTransform: 'capitalize',
            color: tab === t ? 'var(--accent)' : 'var(--text-secondary)',
            borderBottom: `2px solid ${tab === t ? 'var(--accent)' : 'transparent'}`,
            marginBottom: -2, transition: 'all 0.2s', fontFamily: 'DM Sans, sans-serif'
          }}>{t}</button>
        ))}
      </div>

      {/* Overview */}
      {tab === 'overview' && stats && (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16, marginBottom: 40 }}>
            {[
              { label: 'Total Users', count: stats.totalUsers, icon: '👥', color: '#6366f1' },
              { label: 'Job Seekers', count: stats.jobSeekers, icon: '👤', color: '#06b6d4' },
              { label: 'Employers', count: stats.employers, icon: '🏢', color: '#8b5cf6' },
              { label: 'Total Jobs', count: stats.totalJobs, icon: '💼', color: '#f59e0b' },
              { label: 'Active Jobs', count: stats.activeJobs, icon: '✅', color: '#10b981' },
              { label: 'Applications', count: stats.totalApplications, icon: '📋', color: '#ec4899' },
              { label: 'Pending Apps', count: stats.pendingApps, icon: '⏳', color: '#ef4444' },
              { label: 'Messages', count: stats.totalContacts, icon: '✉️', color: '#64748b' },
            ].map(({ label, count, icon, color }) => (
              <div key={label} className="card" style={{ textAlign: 'center', padding: 20 }}>
                <div style={{ fontSize: 28, marginBottom: 6 }}>{icon}</div>
                <div style={{ fontSize: 28, fontWeight: 800, color, fontFamily: 'Syne, sans-serif' }}>{count}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 600 }}>{label}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            <div className="card">
              <h3 style={{ fontSize: 16, marginBottom: 16, fontFamily: 'Syne, sans-serif' }}>🆕 Recent Users</h3>
              {stats.recentUsers?.map(u => (
                <div key={u._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                  <div>
                    <p style={{ fontSize: 14, fontWeight: 600 }}>{u.name}</p>
                    <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{u.email}</p>
                  </div>
                  <span className={`badge badge-${u.role === 'employer' ? 'primary' : 'success'}`}>{u.role}</span>
                </div>
              ))}
            </div>
            <div className="card">
              <h3 style={{ fontSize: 16, marginBottom: 16, fontFamily: 'Syne, sans-serif' }}>💼 Recent Jobs</h3>
              {stats.recentJobs?.map(j => (
                <div key={j._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                  <div>
                    <p style={{ fontSize: 14, fontWeight: 600 }}>{j.title}</p>
                    <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{j.employer?.companyName}</p>
                  </div>
                  <span className={`badge badge-${j.status === 'active' ? 'success' : 'danger'}`}>{j.status}</span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Users */}
      {tab === 'users' && (
        <div className="card">
          <h3 style={{ fontSize: 18, marginBottom: 20, fontFamily: 'Syne, sans-serif' }}>All Users ({users.length})</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--border)' }}>
                  {['Name', 'Email', 'Role', 'Status', 'Joined', 'Action'].map(h => (
                    <th key={h} style={{ padding: '10px 12px', textAlign: 'left', fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u._id} style={{ borderBottom: '1px solid var(--border)' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-hover)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '12px' }}><strong>{u.name}</strong></td>
                    <td style={{ padding: '12px', color: 'var(--text-secondary)' }}>{u.email}</td>
                    <td style={{ padding: '12px' }}><span className={`badge badge-${u.role === 'admin' ? 'danger' : u.role === 'employer' ? 'primary' : 'success'}`}>{u.role}</span></td>
                    <td style={{ padding: '12px' }}><span className={`badge badge-${u.isActive ? 'success' : 'danger'}`}>{u.isActive ? 'Active' : 'Banned'}</span></td>
                    <td style={{ padding: '12px', color: 'var(--text-muted)', fontSize: 13 }}>{new Date(u.createdAt).toLocaleDateString()}</td>
                    <td style={{ padding: '12px' }}>
                      {u.role !== 'admin' && (
                        <button onClick={() => toggleUser(u._id)} className={`btn ${u.isActive ? 'btn-danger' : 'btn-success'}`} style={{ padding: '4px 12px', fontSize: 12 }}>
                          {u.isActive ? 'Ban' : 'Activate'}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Jobs */}
      {tab === 'jobs' && (
        <div className="card">
          <h3 style={{ fontSize: 18, marginBottom: 20, fontFamily: 'Syne, sans-serif' }}>All Jobs ({jobs.length})</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--border)' }}>
                  {['Title', 'Company', 'Location', 'Status', 'Featured', 'Applications', 'Action'].map(h => (
                    <th key={h} style={{ padding: '10px 12px', textAlign: 'left', fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {jobs.map(j => (
                  <tr key={j._id} style={{ borderBottom: '1px solid var(--border)' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-hover)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '12px', fontWeight: 600 }}>{j.title}</td>
                    <td style={{ padding: '12px', color: 'var(--text-secondary)' }}>{j.companyName}</td>
                    <td style={{ padding: '12px', color: 'var(--text-secondary)' }}>{j.location}</td>
                    <td style={{ padding: '12px' }}><span className={`badge badge-${j.status === 'active' ? 'success' : 'danger'}`}>{j.status}</span></td>
                    <td style={{ padding: '12px' }}>{j.isFeatured ? '⭐ Yes' : '—'}</td>
                    <td style={{ padding: '12px', fontWeight: 700, color: 'var(--accent)' }}>{j.applicationsCount}</td>
                    <td style={{ padding: '12px' }}>
                      <button onClick={() => toggleFeatured(j._id)} className="btn btn-outline" style={{ padding: '4px 12px', fontSize: 12 }}>
                        {j.isFeatured ? 'Unfeature' : '⭐ Feature'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Contacts */}
      {tab === 'contacts' && (
        <div className="card">
          <h3 style={{ fontSize: 18, marginBottom: 20, fontFamily: 'Syne, sans-serif' }}>Contact Messages ({contacts.length})</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {contacts.map(c => (
              <div key={c._id} style={{ border: '1px solid var(--border)', borderRadius: 12, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <div>
                    <p style={{ fontWeight: 700, fontSize: 15 }}>{c.name} <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 400 }}>({c.email})</span></p>
                    <p style={{ fontSize: 14, color: 'var(--accent)', fontWeight: 600, marginTop: 2 }}>{c.subject}</p>
                  </div>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span className={`badge badge-${c.status === 'new' ? 'warning' : c.status === 'read' ? 'info' : 'success'}`}>{c.status}</span>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{new Date(c.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{c.message}</p>
                <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                  {['read', 'replied'].map(s => c.status !== s && (
                    <button key={s} onClick={async () => {
                      await axios.put(`${API}/admin/contacts/${c._id}`, { status: s });
                      setContacts(prev => prev.map(x => x._id === c._id ? { ...x, status: s } : x));
                      toast.success(`Marked as ${s}`);
                    }} className="btn btn-outline" style={{ padding: '4px 12px', fontSize: 12, textTransform: 'capitalize' }}>
                      Mark as {s}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
