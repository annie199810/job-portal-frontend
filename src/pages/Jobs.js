import React, { useState, useEffect, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const JobCard = ({ job, savedJobs, onToggleSave }) => {
  const isSaved = savedJobs.includes(job._id);
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
            <span className="badge badge-primary">{job.jobType}</span>
            <span className="badge badge-info">{job.workMode}</span>
            {job.isFeatured && <span className="badge badge-warning">⭐ Featured</span>}
          </div>
          <Link to={`/jobs/${job._id}`} style={{ textDecoration: 'none' }}>
            <h3 style={{ fontSize: 18, marginBottom: 4, color: 'var(--text-primary)', fontFamily: 'Syne, sans-serif' }}
              onMouseEnter={e => e.target.style.color = 'var(--accent)'}
              onMouseLeave={e => e.target.style.color = 'var(--text-primary)'}
            >{job.title}</h3>
          </Link>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', fontWeight: 500 }}>{job.companyName}</p>
        </div>
        <button onClick={() => onToggleSave(job._id)} style={{
          width: 38, height: 38, borderRadius: 10, border: '1.5px solid var(--border)',
          background: isSaved ? 'var(--accent-light)' : 'var(--bg-hover)',
          fontSize: 18, cursor: 'pointer', flexShrink: 0
        }}>{isSaved ? '❤️' : '🤍'}</button>
      </div>

      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>📍 {job.location}</span>
        <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>🎓 {job.experienceLevel}</span>
        <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>🏷️ {job.category}</span>
      </div>

      {job.skills?.length > 0 && (
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {job.skills.slice(0, 4).map(s => (
            <span key={s} className="badge badge-gray">{s}</span>
          ))}
          {job.skills.length > 4 && <span className="badge badge-gray">+{job.skills.length - 4}</span>}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
        {job.salaryMax > 0 ? (
          <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--success)' }}>
            ₹{(job.salaryMin / 100000).toFixed(1)}L - ₹{(job.salaryMax / 100000).toFixed(1)}L/yr
          </span>
        ) : <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Salary not disclosed</span>}
        <Link to={`/jobs/${job._id}`} className="btn btn-primary" style={{ padding: '8px 18px', fontSize: 13 }}>View & Apply</Link>
      </div>
    </div>
  );
};

export default function Jobs() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [savedJobs, setSavedJobs] = useState([]);
  const { user } = useAuth();

  const [filters, setFilters] = useState({
    keyword: searchParams.get('keyword') || '',
    location: searchParams.get('location') || '',
    category: searchParams.get('category') || '',
    jobType: '', experienceLevel: '', workMode: '', salaryMin: '', salaryMax: '',
    sort: '-createdAt'
  });

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    try {
      const params = { ...filters, page, limit: 9 };
      Object.keys(params).forEach(k => !params[k] && delete params[k]);
      const { data } = await axios.get(`${API}/jobs`, { params });
      setJobs(data.jobs);
      setTotal(data.total);
    } catch { toast.error('Failed to load jobs'); }
    finally { setLoading(false); }
  }, [filters, page]);

  useEffect(() => { fetchJobs(); }, [fetchJobs]);

  useEffect(() => {
    if (user?.role === 'jobseeker') {
      axios.get(`${API}/users/saved-jobs`).then(r => setSavedJobs(r.data.map(j => j._id))).catch(() => {});
    }
  }, [user]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const handleToggleSave = async (jobId) => {
    if (!user) return toast.error('Login to save jobs');
    try {
      const { data } = await axios.post(`${API}/users/save-job/${jobId}`);
      setSavedJobs(prev => data.saved ? [...prev, jobId] : prev.filter(id => id !== jobId));
      toast.success(data.message);
    } catch { toast.error('Failed to save job'); }
  };

  const clearFilters = () => {
    setFilters({ keyword: '', location: '', category: '', jobType: '', experienceLevel: '', workMode: '', salaryMin: '', salaryMax: '', sort: '-createdAt' });
    setPage(1);
  };

  const filterSelect = (key, label, options) => (
    <div className="form-group" key={key}>
      <label>{label}</label>
      <select value={filters[key]} onChange={e => handleFilterChange(key, e.target.value)}>
        <option value="">All</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );

  return (
    <div className="container" style={{ padding: '40px 24px' }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 32, marginBottom: 8 }}>Find Jobs</h1>
        <p style={{ color: 'var(--text-secondary)' }}>{total} opportunities available</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 32, alignItems: 'start' }}>
        {/* Filters Sidebar */}
        <div className="card" style={{ position: 'sticky', top: 80 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h3 style={{ fontSize: 16, fontFamily: 'Syne, sans-serif' }}>🔍 Filters</h3>
            <button onClick={clearFilters} style={{ fontSize: 12, color: 'var(--accent)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}>Clear All</button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="form-group">
              <label>Keyword</label>
              <input value={filters.keyword} onChange={e => handleFilterChange('keyword', e.target.value)} placeholder="Job title, skills..." />
            </div>
            <div className="form-group">
              <label>Location</label>
              <input value={filters.location} onChange={e => handleFilterChange('location', e.target.value)} placeholder="City, state..." />
            </div>
            {filterSelect('category', 'Category', ['Technology', 'Marketing', 'Finance', 'Healthcare', 'Education', 'Design', 'Sales', 'HR', 'Operations', 'Other'])}
            {filterSelect('jobType', 'Job Type', ['Full-time', 'Part-time', 'Contract', 'Internship', 'Remote', 'Hybrid'])}
            {filterSelect('experienceLevel', 'Experience', ['Fresher', 'Junior', 'Mid-level', 'Senior', 'Lead', 'Manager'])}
            {filterSelect('workMode', 'Work Mode', ['On-site', 'Remote', 'Hybrid'])}
            {filterSelect('sort', 'Sort By', [
              { v: '-createdAt', l: 'Latest First' }, { v: 'createdAt', l: 'Oldest First' },
              { v: '-salaryMax', l: 'Highest Salary' }, { v: '-views', l: 'Most Viewed' }
            ].map(o => o.l))}
          </div>
        </div>

        {/* Jobs List */}
        <div>
          {loading ? (
            <div className="loading-spinner"><div className="spinner" /></div>
          ) : jobs.length === 0 ? (
            <div className="empty-state">
              <div style={{ fontSize: 64 }}>🔍</div>
              <h3>No jobs found</h3>
              <p>Try adjusting your filters</p>
              <button onClick={clearFilters} className="btn btn-primary" style={{ marginTop: 16 }}>Clear Filters</button>
            </div>
          ) : (
            <>
              <div className="grid-2" style={{ marginBottom: 32 }}>
                {jobs.map(job => (
                  <JobCard key={job._id} job={job} savedJobs={savedJobs} onToggleSave={handleToggleSave} />
                ))}
              </div>

              {/* Pagination */}
              {total > 9 && (
                <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
                  {Array.from({ length: Math.ceil(total / 9) }, (_, i) => i + 1).map(p => (
                    <button key={p} onClick={() => { setPage(p); window.scrollTo(0, 0); }} style={{
                      width: 40, height: 40, borderRadius: 10, border: '1.5px solid var(--border)',
                      background: page === p ? 'var(--accent)' : 'var(--bg-hover)',
                      color: page === p ? 'white' : 'var(--text-primary)',
                      fontWeight: 600, cursor: 'pointer', transition: 'var(--transition)'
                    }}>{p}</button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
