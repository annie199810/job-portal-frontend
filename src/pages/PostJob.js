import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function PostJob() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: '', description: '', location: '', jobType: 'Full-time', category: 'Technology',
    experienceLevel: 'Fresher', workMode: 'On-site', salaryMin: '', salaryMax: '',
    salaryPeriod: 'Yearly', openings: 1, skills: '', requirements: '', responsibilities: '',
    benefits: '', applicationDeadline: '', status: 'active'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...form,
        skills: form.skills.split(',').map(s => s.trim()).filter(Boolean),
        requirements: form.requirements.split('\n').filter(Boolean),
        responsibilities: form.responsibilities.split('\n').filter(Boolean),
        benefits: form.benefits.split(',').map(s => s.trim()).filter(Boolean),
        salaryMin: Number(form.salaryMin) || 0,
        salaryMax: Number(form.salaryMax) || 0,
        openings: Number(form.openings) || 1,
      };
      await axios.post(`${API}/jobs`, payload);
      toast.success('Job posted successfully! 🎉');
      navigate('/dashboard/employer');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to post job');
    } finally { setLoading(false); }
  };

  const f = (key, label, type = 'text', options = null, placeholder = '') => (
    <div className="form-group" key={key}>
      <label>{label}</label>
      {options ? (
        <select value={form[key]} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))}>
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : type === 'textarea' ? (
        <textarea value={form[key]} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} rows={4} placeholder={placeholder} />
      ) : (
        <input type={type} value={form[key]} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} placeholder={placeholder} />
      )}
    </div>
  );

  return (
    <div className="container" style={{ padding: '40px 24px', maxWidth: 900 }}>
      <h1 style={{ fontSize: 28, marginBottom: 8 }}>Post a New Job</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 32 }}>Fill in the details to attract the right candidates</p>

      <form onSubmit={handleSubmit}>
        <div className="card" style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: 18, marginBottom: 20, fontFamily: 'Syne, sans-serif' }}>📋 Basic Information</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div style={{ gridColumn: '1/-1' }}>{f('title', 'Job Title *', 'text', null, 'e.g. Senior React Developer')}</div>
            {f('location', 'Location *', 'text', null, 'e.g. Chennai, Tamil Nadu')}
            {f('category', 'Category', 'text', ['Technology', 'Marketing', 'Finance', 'Healthcare', 'Education', 'Design', 'Sales', 'HR', 'Operations', 'Other'])}
            {f('jobType', 'Job Type', 'text', ['Full-time', 'Part-time', 'Contract', 'Internship', 'Remote', 'Hybrid'])}
            {f('experienceLevel', 'Experience Level', 'text', ['Fresher', 'Junior', 'Mid-level', 'Senior', 'Lead', 'Manager'])}
            {f('workMode', 'Work Mode', 'text', ['On-site', 'Remote', 'Hybrid'])}
            {f('openings', 'Number of Openings', 'number', null, '1')}
            {f('applicationDeadline', 'Application Deadline', 'date')}
            {f('status', 'Status', 'text', ['active', 'draft', 'closed'])}
          </div>
        </div>

        <div className="card" style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: 18, marginBottom: 20, fontFamily: 'Syne, sans-serif' }}>💰 Salary Information</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
            {f('salaryMin', 'Min Salary (₹)', 'number', null, 'e.g. 400000')}
            {f('salaryMax', 'Max Salary (₹)', 'number', null, 'e.g. 800000')}
            {f('salaryPeriod', 'Period', 'text', ['Yearly', 'Monthly', 'Hourly'])}
          </div>
        </div>

        <div className="card" style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: 18, marginBottom: 20, fontFamily: 'Syne, sans-serif' }}>📝 Job Details</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="form-group">
              <label>Job Description *</label>
              <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                rows={6} placeholder="Describe the role, responsibilities, and what makes this opportunity special..." required />
            </div>
            {f('requirements', 'Requirements (one per line)', 'textarea', null, 'Bachelor\'s degree in Computer Science\n3+ years of React experience\n...')}
            {f('responsibilities', 'Responsibilities (one per line)', 'textarea', null, 'Build and maintain React applications\nCollaborate with cross-functional teams\n...')}
            {f('skills', 'Required Skills (comma separated)', 'text', null, 'React, Node.js, MongoDB, REST APIs')}
            {f('benefits', 'Benefits & Perks (comma separated)', 'text', null, 'Health Insurance, Remote Work, Flexible Hours, Gym Membership')}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 12 }}>
          <button type="submit" className="btn btn-primary" style={{ padding: '14px 32px', fontSize: 15 }} disabled={loading}>
            {loading ? 'Posting...' : '🚀 Post Job'}
          </button>
          <button type="button" className="btn btn-outline" onClick={() => navigate('/dashboard/employer')}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
