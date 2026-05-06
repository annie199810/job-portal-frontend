import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function JobDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [resume, setResume] = useState('');
  const [hasApplied, setHasApplied] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    axios.get(`${API}/jobs/${id}`).then(r => setJob(r.data)).catch(() => toast.error('Job not found')).finally(() => setLoading(false));
    if (user?.role === 'jobseeker') {
      axios.get(`${API}/applications/my-applications`).then(r => {
        setHasApplied(r.data.some(a => a.job?._id === id));
      }).catch(() => {});
      axios.get(`${API}/users/saved-jobs`).then(r => {
        setIsSaved(r.data.some(j => j._id === id));
      }).catch(() => {});
    }
  }, [id, user]);

  const handleApply = async (e) => {
    e.preventDefault();
    if (!user) return navigate('/login');
    setApplying(true);
    try {
      await axios.post(`${API}/applications/apply/${id}`, { coverLetter, resume });
      toast.success('Application submitted successfully! 🎉');
      setHasApplied(true);
      setShowApplyForm(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to apply');
    } finally {
      setApplying(false);
    }
  };

  const handleSave = async () => {
    if (!user) return navigate('/login');
    try {
      const { data } = await axios.post(`${API}/users/save-job/${id}`);
      setIsSaved(data.saved);
      toast.success(data.message);
    } catch { toast.error('Failed to save'); }
  };

  if (loading) return <div className="loading-spinner"><div className="spinner" /></div>;
  if (!job) return <div className="empty-state"><h3>Job not found</h3><Link to="/jobs" className="btn btn-primary" style={{ marginTop: 16 }}>Back to Jobs</Link></div>;

  const statusColor = { active: 'success', closed: 'danger', draft: 'warning' };

  return (
    <div className="container" style={{ padding: '40px 24px' }}>
      <Link to="/jobs" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--text-secondary)', fontSize: 14, marginBottom: 24, fontWeight: 500 }}>
        ← Back to Jobs
      </Link>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 32, alignItems: 'start' }}>
        {/* Main */}
        <div>
          <div className="card" style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
              <div>
                <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
                  <span className={`badge badge-${statusColor[job.status]}`}>{job.status}</span>
                  <span className="badge badge-primary">{job.jobType}</span>
                  <span className="badge badge-info">{job.workMode}</span>
                  {job.isFeatured && <span className="badge badge-warning">⭐ Featured</span>}
                </div>
                <h1 style={{ fontSize: 28, marginBottom: 8, fontFamily: 'Syne, sans-serif' }}>{job.title}</h1>
                <p style={{ fontSize: 16, color: 'var(--text-secondary)', fontWeight: 500 }}>{job.companyName}</p>
              </div>
              <button onClick={handleSave} style={{
                padding: '8px 16px', borderRadius: 10, border: '1.5px solid var(--border)',
                background: isSaved ? 'var(--accent-light)' : 'var(--bg-hover)',
                fontSize: 14, cursor: 'pointer', fontWeight: 600, color: isSaved ? 'var(--accent)' : 'var(--text-secondary)'
              }}>{isSaved ? '❤️ Saved' : '🤍 Save'}</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16, padding: '20px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', marginBottom: 24 }}>
              {[
                { icon: '📍', label: 'Location', value: job.location },
                { icon: '🎓', label: 'Experience', value: job.experienceLevel },
                { icon: '🏷️', label: 'Category', value: job.category },
                { icon: '👥', label: 'Openings', value: `${job.openings} position(s)` },
                { icon: '👁️', label: 'Views', value: job.views },
                { icon: '📋', label: 'Applied', value: job.applicationsCount },
              ].map(({ icon, label, value }) => (
                <div key={label}>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4, fontWeight: 600 }}>{icon} {label}</div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{value}</div>
                </div>
              ))}
            </div>

            {job.salaryMax > 0 && (
              <div style={{ background: 'var(--bg-hover)', borderRadius: 12, padding: '16px 20px', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 24 }}>💰</span>
                <div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>SALARY RANGE</div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--success)', fontFamily: 'Syne, sans-serif' }}>
                    ₹{(job.salaryMin / 100000).toFixed(1)}L - ₹{(job.salaryMax / 100000).toFixed(1)}L / {job.salaryPeriod}
                  </div>
                </div>
              </div>
            )}

            <div style={{ marginBottom: 24 }}>
              <h3 style={{ fontSize: 18, marginBottom: 12, fontFamily: 'Syne, sans-serif' }}>Job Description</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: 15 }}>{job.description}</p>
            </div>

            {job.requirements?.length > 0 && (
              <div style={{ marginBottom: 24 }}>
                <h3 style={{ fontSize: 18, marginBottom: 12, fontFamily: 'Syne, sans-serif' }}>Requirements</h3>
                <ul style={{ paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {job.requirements.map((r, i) => <li key={i} style={{ color: 'var(--text-secondary)', fontSize: 15 }}>{r}</li>)}
                </ul>
              </div>
            )}

            {job.responsibilities?.length > 0 && (
              <div style={{ marginBottom: 24 }}>
                <h3 style={{ fontSize: 18, marginBottom: 12, fontFamily: 'Syne, sans-serif' }}>Responsibilities</h3>
                <ul style={{ paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {job.responsibilities.map((r, i) => <li key={i} style={{ color: 'var(--text-secondary)', fontSize: 15 }}>{r}</li>)}
                </ul>
              </div>
            )}

            {job.skills?.length > 0 && (
              <div style={{ marginBottom: 24 }}>
                <h3 style={{ fontSize: 18, marginBottom: 12, fontFamily: 'Syne, sans-serif' }}>Required Skills</h3>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {job.skills.map(s => <span key={s} className="badge badge-primary">{s}</span>)}
                </div>
              </div>
            )}

            {job.benefits?.length > 0 && (
              <div>
                <h3 style={{ fontSize: 18, marginBottom: 12, fontFamily: 'Syne, sans-serif' }}>Benefits & Perks</h3>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {job.benefits.map(b => <span key={b} className="badge badge-success">✓ {b}</span>)}
                </div>
              </div>
            )}
          </div>

          {/* Apply Form */}
          {showApplyForm && (
            <div className="card">
              <h3 style={{ fontSize: 20, marginBottom: 20, fontFamily: 'Syne, sans-serif' }}>Apply for this Position</h3>
              <form onSubmit={handleApply} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="form-group">
                  <label>Resume URL (optional)</label>
                  <input value={resume} onChange={e => setResume(e.target.value)} placeholder="https://drive.google.com/your-resume" />
                </div>
                <div className="form-group">
                  <label>Cover Letter</label>
                  <textarea value={coverLetter} onChange={e => setCoverLetter(e.target.value)}
                    rows={6} placeholder="Tell the employer why you're the perfect fit..." />
                </div>
                <div style={{ display: 'flex', gap: 12 }}>
                  <button type="submit" className="btn btn-primary" disabled={applying}>
                    {applying ? 'Submitting...' : '🚀 Submit Application'}
                  </button>
                  <button type="button" className="btn btn-outline" onClick={() => setShowApplyForm(false)}>Cancel</button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Apply Button */}
          <div className="card">
            {job.status !== 'active' ? (
              <div style={{ textAlign: 'center', color: 'var(--danger)', fontWeight: 600, padding: '8px 0' }}>
                ⛔ This job is no longer accepting applications
              </div>
            ) : hasApplied ? (
              <div style={{ textAlign: 'center', color: 'var(--success)', fontWeight: 600, padding: '8px 0' }}>
                ✅ You have already applied for this job
              </div>
            ) : user?.role === 'jobseeker' ? (
              <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: 16 }}
                onClick={() => setShowApplyForm(true)}>
                🚀 Apply Now
              </button>
            ) : !user ? (
              <Link to="/login" className="btn btn-primary" style={{ width: '100%', textAlign: 'center', padding: '14px', fontSize: 16 }}>
                Login to Apply
              </Link>
            ) : (
              <div style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: 14 }}>Only job seekers can apply</div>
            )}
            {job.applicationDeadline && (
              <p style={{ fontSize: 13, color: 'var(--danger)', textAlign: 'center', marginTop: 12, fontWeight: 500 }}>
                ⏰ Deadline: {new Date(job.applicationDeadline).toLocaleDateString()}
              </p>
            )}
          </div>

          {/* Company Info */}
          <div className="card">
            <h3 style={{ fontSize: 16, marginBottom: 16, fontFamily: 'Syne, sans-serif' }}>About the Company</h3>
            <h4 style={{ fontSize: 15, marginBottom: 8 }}>{job.employer?.companyName || job.companyName}</h4>
            {job.employer?.companyDescription && <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>{job.employer.companyDescription}</p>}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {job.employer?.industry && <div style={{ fontSize: 13 }}><strong>Industry:</strong> <span style={{ color: 'var(--text-secondary)' }}>{job.employer.industry}</span></div>}
              {job.employer?.companySize && <div style={{ fontSize: 13 }}><strong>Size:</strong> <span style={{ color: 'var(--text-secondary)' }}>{job.employer.companySize} employees</span></div>}
              {job.employer?.companyWebsite && (
                <a href={job.employer.companyWebsite} target="_blank" rel="noopener noreferrer" style={{ fontSize: 13, color: 'var(--accent)', fontWeight: 500 }}>🌐 Visit Website</a>
              )}
            </div>
          </div>

          {/* Job Summary */}
          <div className="card">
            <h3 style={{ fontSize: 16, marginBottom: 16, fontFamily: 'Syne, sans-serif' }}>Job Summary</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { label: 'Posted', value: new Date(job.createdAt).toLocaleDateString() },
                { label: 'Job Type', value: job.jobType },
                { label: 'Work Mode', value: job.workMode },
                { label: 'Experience', value: job.experienceLevel },
                { label: 'Category', value: job.category },
              ].map(({ label, value }) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
                  <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>{label}</span>
                  <span style={{ fontWeight: 600 }}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
