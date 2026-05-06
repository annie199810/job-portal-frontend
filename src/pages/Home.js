import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const categoryIcons = {
  Technology: '💻', Marketing: '📣', Finance: '💰', Healthcare: '🏥',
  Education: '🎓', Design: '🎨', Sales: '📈', HR: '👥', Operations: '⚙️', Other: '🏢'
};

export default function Home() {
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [stats, setStats] = useState({ jobs: 0, companies: 0, placed: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`${API}/jobs/featured`).then(r => setFeaturedJobs(r.data)).catch(() => {});
    axios.get(`${API}/jobs?limit=1`).then(r => setStats(s => ({ ...s, jobs: r.data.total }))).catch(() => {});
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (keyword) params.set('keyword', keyword);
    if (location) params.set('location', location);
    navigate(`/jobs?${params.toString()}`);
  };

  const categories = ['Technology', 'Marketing', 'Finance', 'Healthcare', 'Design', 'Sales', 'HR', 'Operations'];

  return (
    <div>
      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%)',
        padding: '100px 0 80px', position: 'relative', overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(circle at 20% 80%, rgba(255,255,255,0.05) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.08) 0%, transparent 50%)'
        }} />
        <div className="container" style={{ position: 'relative', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.15)', borderRadius: 20, padding: '6px 16px', marginBottom: 24 }}>
            <span style={{ fontSize: 12, color: 'white', fontWeight: 600 }}>🚀 {stats.jobs}+ Active Jobs Available</span>
          </div>
          <h1 style={{ fontSize: 'clamp(36px, 6vw, 72px)', color: 'white', marginBottom: 20, lineHeight: 1.1, fontFamily: 'Syne, sans-serif' }}>
            Find Your <span style={{ color: '#fcd34d' }}>Dream Job</span><br />Land It Fast
          </h1>
          <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.85)', marginBottom: 48, maxWidth: 600, margin: '0 auto 48px' }}>
            Thousands of opportunities across all industries. Connect with top employers and take the next step in your career.
          </p>

          <form onSubmit={handleSearch} style={{
            display: 'flex', gap: 12, maxWidth: 700, margin: '0 auto', flexWrap: 'wrap',
            background: 'white', borderRadius: 16, padding: 8, boxShadow: '0 20px 60px rgba(0,0,0,0.2)'
          }}>
            <input value={keyword} onChange={e => setKeyword(e.target.value)} placeholder="🔍  Job title, skills, keywords..."
              style={{ flex: 2, minWidth: 200, padding: '12px 16px', border: 'none', borderRadius: 10, fontSize: 15, outline: 'none', background: '#f8f9ff', color: '#0f0f23' }} />
            <input value={location} onChange={e => setLocation(e.target.value)} placeholder="📍  City, state, remote..."
              style={{ flex: 1, minWidth: 150, padding: '12px 16px', border: 'none', borderRadius: 10, fontSize: 15, outline: 'none', background: '#f8f9ff', color: '#0f0f23' }} />
            <button type="submit" style={{
              padding: '12px 28px', background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
              color: 'white', border: 'none', borderRadius: 10, fontWeight: 700, fontSize: 15,
              cursor: 'pointer', whiteSpace: 'nowrap', fontFamily: 'Syne, sans-serif'
            }}>Search Jobs</button>
          </form>

          <div style={{ display: 'flex', gap: 24, justifyContent: 'center', marginTop: 32, flexWrap: 'wrap' }}>
            {['React', 'Node.js', 'Python', 'Full Stack', 'DevOps'].map(tag => (
              <button key={tag} onClick={() => navigate(`/jobs?keyword=${tag}`)} style={{
                padding: '6px 16px', borderRadius: 20, border: '1.5px solid rgba(255,255,255,0.4)',
                background: 'rgba(255,255,255,0.1)', color: 'white', fontSize: 13, cursor: 'pointer',
                transition: 'all 0.2s'
              }}
                onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.2)'}
                onMouseLeave={e => e.target.style.background = 'rgba(255,255,255,0.1)'}
              >{tag}</button>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: '60px 0', background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 32, textAlign: 'center' }}>
            {[
              { num: `${stats.jobs}+`, label: 'Active Jobs', icon: '💼' },
              { num: '500+', label: 'Companies', icon: '🏢' },
              { num: '10K+', label: 'Job Seekers', icon: '👥' },
              { num: '8K+', label: 'Placements Made', icon: '🎯' },
            ].map(({ num, label, icon }) => (
              <div key={label} style={{ padding: 24 }}>
                <div style={{ fontSize: 36, marginBottom: 8 }}>{icon}</div>
                <div style={{ fontSize: 36, fontWeight: 800, fontFamily: 'Syne, sans-serif', color: 'var(--accent)', marginBottom: 4 }}>{num}</div>
                <div style={{ fontSize: 14, color: 'var(--text-secondary)', fontWeight: 500 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontSize: 'clamp(24px, 3vw, 40px)', marginBottom: 12 }}>Browse by Category</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 16 }}>Explore opportunities in your field</p>
          </div>
          <div className="grid-4">
            {categories.map(cat => (
              <Link to={`/jobs?category=${cat}`} key={cat} style={{ textDecoration: 'none' }}>
                <div className="card" style={{ textAlign: 'center', cursor: 'pointer' }}>
                  <div style={{ fontSize: 40, marginBottom: 12 }}>{categoryIcons[cat]}</div>
                  <h3 style={{ fontSize: 16, marginBottom: 4, fontFamily: 'Syne, sans-serif' }}>{cat}</h3>
                  <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>View openings →</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      {featuredJobs.length > 0 && (
        <section style={{ padding: '80px 0', background: 'var(--bg-secondary)' }}>
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40, flexWrap: 'wrap', gap: 16 }}>
              <div>
                <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', marginBottom: 8 }}>⭐ Featured Jobs</h2>
                <p style={{ color: 'var(--text-secondary)' }}>Top opportunities from leading companies</p>
              </div>
              <Link to="/jobs" className="btn btn-outline">View All Jobs →</Link>
            </div>
            <div className="grid-3">
              {featuredJobs.map(job => (
                <Link to={`/jobs/${job._id}`} key={job._id} style={{ textDecoration: 'none' }}>
                  <div className="card" style={{ cursor: 'pointer', height: '100%' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
                      <div style={{ width: 48, height: 48, borderRadius: 12, background: 'var(--accent-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>
                        {categoryIcons[job.category] || '🏢'}
                      </div>
                      <span className="badge badge-primary">{job.jobType}</span>
                    </div>
                    <h3 style={{ fontSize: 17, marginBottom: 6, fontFamily: 'Syne, sans-serif' }}>{job.title}</h3>
                    <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 12 }}>{job.companyName}</p>
                    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                      <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>📍 {job.location}</span>
                      <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>💼 {job.experienceLevel}</span>
                    </div>
                    {job.salaryMax > 0 && (
                      <div style={{ marginTop: 12, fontSize: 15, fontWeight: 700, color: 'var(--success)' }}>
                        ₹{(job.salaryMin / 100000).toFixed(1)}L - ₹{(job.salaryMax / 100000).toFixed(1)}L
                      </div>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <div style={{
            background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%)',
            borderRadius: 24, padding: '60px 40px', textAlign: 'center', color: 'white',
            position: 'relative', overflow: 'hidden'
          }}>
            <h2 style={{ fontSize: 'clamp(24px, 4vw, 42px)', marginBottom: 16, fontFamily: 'Syne, sans-serif' }}>
              Ready to Find Your Next Opportunity?
            </h2>
            <p style={{ fontSize: 18, opacity: 0.9, marginBottom: 32 }}>
              Join thousands of professionals who found their dream job through JobSphere
            </p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/register" style={{
                padding: '14px 32px', background: 'white', color: 'var(--accent)',
                borderRadius: 12, fontWeight: 700, fontSize: 16, fontFamily: 'Syne, sans-serif'
              }}>Create Free Account</Link>
              <Link to="/jobs" style={{
                padding: '14px 32px', border: '2px solid white', color: 'white',
                borderRadius: 12, fontWeight: 600, fontSize: 16
              }}>Browse Jobs</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
