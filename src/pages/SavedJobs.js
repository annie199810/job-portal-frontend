import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function SavedJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${API}/users/saved-jobs`).then(r => setJobs(r.data)).catch(() => toast.error('Failed to load')).finally(() => setLoading(false));
  }, []);

  const handleRemove = async (jobId) => {
    try {
      await axios.post(`${API}/users/save-job/${jobId}`);
      setJobs(prev => prev.filter(j => j._id !== jobId));
      toast.success('Removed from saved jobs');
    } catch { toast.error('Failed to remove'); }
  };

  if (loading) return <div className="loading-spinner"><div className="spinner" /></div>;

  return (
    <div className="container" style={{ padding: '40px 24px' }}>
      <h1 style={{ fontSize: 28, marginBottom: 8 }}>❤️ Saved Jobs</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 32 }}>{jobs.length} jobs saved</p>

      {jobs.length === 0 ? (
        <div className="empty-state">
          <div style={{ fontSize: 64 }}>🤍</div>
          <h3>No saved jobs yet</h3>
          <p>Browse jobs and save the ones you like!</p>
          <Link to="/jobs" className="btn btn-primary" style={{ marginTop: 16 }}>Browse Jobs</Link>
        </div>
      ) : (
        <div className="grid-2">
          {jobs.map(job => (
            <div key={job._id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div>
                  <span className="badge badge-primary" style={{ marginBottom: 8, display: 'inline-block' }}>{job.jobType}</span>
                  <h3 style={{ fontSize: 17, marginBottom: 4, fontFamily: 'Syne, sans-serif' }}>{job.title}</h3>
                  <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{job.companyName}</p>
                </div>
                <button onClick={() => handleRemove(job._id)} style={{
                  width: 36, height: 36, borderRadius: 8, border: '1.5px solid var(--border)',
                  background: 'var(--bg-hover)', cursor: 'pointer', fontSize: 16
                }}>❌</button>
              </div>
              <div style={{ display: 'flex', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>📍 {job.location}</span>
                <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>🎓 {job.experienceLevel}</span>
              </div>
              {job.salaryMax > 0 && (
                <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--success)', marginBottom: 16 }}>
                  ₹{(job.salaryMin / 100000).toFixed(1)}L - ₹{(job.salaryMax / 100000).toFixed(1)}L/yr
                </div>
              )}
              <div style={{ display: 'flex', gap: 10 }}>
                <Link to={`/jobs/${job._id}`} className="btn btn-primary" style={{ padding: '8px 18px', fontSize: 13 }}>View & Apply</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
