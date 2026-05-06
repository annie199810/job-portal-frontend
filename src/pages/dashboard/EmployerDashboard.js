import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const statusColors = { pending: 'warning', reviewing: 'info', shortlisted: 'primary', interview: 'primary', offered: 'success', rejected: 'danger', withdrawn: 'gray' };

export default function EmployerDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [jobApplicants, setJobApplicants] = useState([]);
  const [loadingApplicants, setLoadingApplicants] = useState(false);

  useEffect(() => {
    Promise.all([
      axios.get(`${API}/jobs/employer/my-jobs`),
      axios.get(`${API}/applications/employer`)
    ]).then(([jobsRes, appsRes]) => {
      setJobs(jobsRes.data);
      setApplications(appsRes.data);
    }).finally(() => setLoading(false));
  }, []);

  const loadApplicants = async (jobId) => {
    setSelectedJob(jobId);
    setLoadingApplicants(true);
    try {
      const { data } = await axios.get(`${API}/applications/job/${jobId}`);
      setJobApplicants(data);
    } catch { toast.error('Failed to load applicants'); }
    finally { setLoadingApplicants(false); }
  };

  const updateStatus = async (appId, status, note = '') => {
    try {
      await axios.put(`${API}/applications/${appId}/status`, { status, note });
      setJobApplicants(prev => prev.map(a => a._id === appId ? { ...a, status } : a));
      setApplications(prev => prev.map(a => a._id === appId ? { ...a, status } : a));
      toast.success(`Status updated to ${status}`);
    } catch { toast.error('Failed to update status'); }
  };

  const deleteJob = async (jobId) => {
    if (!window.confirm('Delete this job? All applications will also be deleted.')) return;
    try {
      await axios.delete(`${API}/jobs/${jobId}`);
      setJobs(prev => prev.filter(j => j._id !== jobId));
      toast.success('Job deleted');
    } catch { toast.error('Failed to delete'); }
  };

  if (loading) return <div className="loading-spinner"><div className="spinner" /></div>;

  return (
    <div className="container" style={{ padding: '40px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 style={{ fontSize: 28, marginBottom: 4 }}>Employer Dashboard</h1>
          <p style={{ color: 'var(--text-secondary)' }}>{user.companyName || user.name}</p>
        </div>
        <Link to="/post-job" className="btn btn-primary">➕ Post New Job</Link>
      </div>

      {/* Stats */}
      <div className="grid-4" style={{ marginBottom: 40 }}>
        {[
          { label: 'Total Jobs', count: jobs.length, icon: '💼', color: '#6366f1' },
          { label: 'Active Jobs', count: jobs.filter(j => j.status === 'active').length, icon: '✅', color: '#10b981' },
          { label: 'Total Applications', count: applications.length, icon: '📋', color: '#06b6d4' },
          { label: 'Pending Review', count: applications.filter(a => a.status === 'pending').length, icon: '⏳', color: '#f59e0b' },
        ].map(({ label, count, icon, color }) => (
          <div key={label} className="card" style={{ textAlign: 'center', padding: 24 }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{icon}</div>
            <div style={{ fontSize: 32, fontWeight: 800, color, fontFamily: 'Syne, sans-serif' }}>{count}</div>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 500 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Jobs Table */}
      <div className="card" style={{ marginBottom: 32 }}>
        <h3 style={{ fontSize: 18, fontFamily: 'Syne, sans-serif', marginBottom: 20 }}>My Job Listings</h3>
        {jobs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>💼</div>
            <p>No jobs posted yet.</p>
            <Link to="/post-job" className="btn btn-primary" style={{ marginTop: 12 }}>Post Your First Job</Link>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--border)' }}>
                  {['Job Title', 'Location', 'Type', 'Status', 'Applications', 'Views', 'Actions'].map(h => (
                    <th key={h} style={{ padding: '10px 12px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: 600, fontSize: 12, whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {jobs.map(job => (
                  <tr key={job._id} style={{ borderBottom: '1px solid var(--border)' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-hover)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '12px' }}>
                      <div style={{ fontWeight: 600 }}>{job.title}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{new Date(job.createdAt).toLocaleDateString()}</div>
                    </td>
                    <td style={{ padding: '12px', color: 'var(--text-secondary)' }}>{job.location}</td>
                    <td style={{ padding: '12px' }}><span className="badge badge-primary">{job.jobType}</span></td>
                    <td style={{ padding: '12px' }}><span className={`badge badge-${job.status === 'active' ? 'success' : job.status === 'closed' ? 'danger' : 'warning'}`}>{job.status}</span></td>
                    <td style={{ padding: '12px', fontWeight: 700, color: 'var(--accent)' }}>{job.applicationsCount}</td>
                    <td style={{ padding: '12px', color: 'var(--text-secondary)' }}>{job.views}</td>
                    <td style={{ padding: '12px' }}>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button onClick={() => loadApplicants(job._id)} className="btn btn-outline" style={{ padding: '4px 10px', fontSize: 12 }}>👥 View</button>
                        <button onClick={() => deleteJob(job._id)} className="btn btn-danger" style={{ padding: '4px 10px', fontSize: 12 }}>🗑️</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Applicants Panel */}
      {selectedJob && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h3 style={{ fontSize: 18, fontFamily: 'Syne, sans-serif' }}>
              Applicants for: {jobs.find(j => j._id === selectedJob)?.title}
            </h3>
            <button onClick={() => setSelectedJob(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20 }}>✕</button>
          </div>

          {loadingApplicants ? (
            <div className="loading-spinner"><div className="spinner" /></div>
          ) : jobApplicants.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--text-muted)' }}>No applications yet</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {jobApplicants.map(app => (
                <div key={app._id} style={{ border: '1px solid var(--border)', borderRadius: 12, padding: 20 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                        <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 16 }}>
                          {app.applicant?.name?.charAt(0)}
                        </div>
                        <div>
                          <p style={{ fontWeight: 700, fontSize: 15 }}>{app.applicant?.name}</p>
                          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>{app.applicant?.email}</p>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 8 }}>
                        {app.applicant?.experience && <span className="badge badge-gray">💼 {app.applicant.experience} exp</span>}
                        {app.applicant?.skills?.slice(0, 3).map(s => <span key={s} className="badge badge-primary">{s}</span>)}
                      </div>
                      <div style={{ display: 'flex', gap: 12 }}>
                        {app.applicant?.linkedIn && <a href={app.applicant.linkedIn} target="_blank" rel="noopener noreferrer" style={{ fontSize: 13, color: 'var(--accent)' }}>LinkedIn →</a>}
                        {app.applicant?.github && <a href={app.applicant.github} target="_blank" rel="noopener noreferrer" style={{ fontSize: 13, color: 'var(--accent)' }}>GitHub →</a>}
                        {app.applicant?.resume && <a href={app.applicant.resume} target="_blank" rel="noopener noreferrer" style={{ fontSize: 13, color: 'var(--success)' }}>📄 Resume</a>}
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
                      <span className={`badge badge-${statusColors[app.status]}`}>{app.status}</span>
                      <select value={app.status} onChange={e => updateStatus(app._id, e.target.value)}
                        style={{ padding: '6px 10px', borderRadius: 8, border: '1.5px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text-primary)', fontSize: 13, cursor: 'pointer' }}>
                        {['pending', 'reviewing', 'shortlisted', 'interview', 'offered', 'rejected'].map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {app.coverLetter && (
                    <div style={{ marginTop: 12, padding: '12px 16px', background: 'var(--bg-hover)', borderRadius: 8 }}>
                      <p style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 4 }}>COVER LETTER</p>
                      <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{app.coverLetter}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
