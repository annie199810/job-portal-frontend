import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({ ...user });
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState('profile');

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.put(`${API}/auth/profile`, form);
      updateUser(data);
      toast.success('Profile updated successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally { setLoading(false); }
  };

  const fields = user.role === 'jobseeker'
    ? [
        ['name', 'Full Name', 'text'], ['phone', 'Phone', 'text'], ['location', 'Location', 'text'],
        ['bio', 'Bio', 'textarea'], ['skills', 'Skills (comma separated)', 'text'],
        ['experience', 'Years of Experience', 'text'], ['education', 'Education', 'text'],
        ['resume', 'Resume URL', 'text'], ['linkedIn', 'LinkedIn URL', 'text'],
        ['github', 'GitHub URL', 'text'], ['portfolio', 'Portfolio URL', 'text'],
      ]
    : [
        ['name', 'Contact Name', 'text'], ['phone', 'Phone', 'text'],
        ['companyName', 'Company Name', 'text'], ['companyWebsite', 'Company Website', 'text'],
        ['industry', 'Industry', 'text'], ['companySize', 'Company Size', 'text'],
        ['companyDescription', 'Company Description', 'textarea'],
      ];

  return (
    <div className="container" style={{ padding: '40px 24px', maxWidth: 800 }}>
      <h1 style={{ fontSize: 28, marginBottom: 8 }}>My Profile</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 32 }}>Manage your account information</p>

      <div style={{ display: 'flex', gap: 8, marginBottom: 32 }}>
        {[['profile', '👤 Profile'], ['security', '🔒 Security']].map(([key, label]) => (
          <button key={key} onClick={() => setTab(key)} style={{
            padding: '8px 20px', borderRadius: 8, border: 'none', cursor: 'pointer',
            background: tab === key ? 'var(--accent)' : 'var(--bg-hover)',
            color: tab === key ? 'white' : 'var(--text-secondary)', fontWeight: 600, fontSize: 14,
            fontFamily: 'DM Sans, sans-serif'
          }}>{label}</button>
        ))}
      </div>

      {tab === 'profile' ? (
        <div className="card">
          <form onSubmit={handleUpdate} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {fields.map(([key, label, type]) => (
                <div key={key} className="form-group" style={type === 'textarea' ? { gridColumn: '1 / -1' } : {}}>
                  <label>{label}</label>
                  {type === 'textarea'
                    ? <textarea value={form[key] || ''} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} rows={4} />
                    : <input type={type} value={form[key] || ''} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} />
                  }
                </div>
              ))}
            </div>
            <div>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Saving...' : '💾 Save Changes'}
              </button>
            </div>
          </form>
        </div>
      ) : (
        <SecurityTab />
      )}
    </div>
  );
}

function SecurityTab() {
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.newPassword !== form.confirmPassword) return toast.error('Passwords do not match');
    setLoading(true);
    try {
      await axios.put(`${API}/auth/change-password`, form);
      toast.success('Password changed successfully!');
      setForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
    finally { setLoading(false); }
  };

  return (
    <div className="card" style={{ maxWidth: 480 }}>
      <h3 style={{ fontSize: 18, marginBottom: 20 }}>Change Password</h3>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {[['currentPassword', 'Current Password'], ['newPassword', 'New Password'], ['confirmPassword', 'Confirm New Password']].map(([key, label]) => (
          <div key={key} className="form-group">
            <label>{label}</label>
            <input type="password" value={form[key]} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} required minLength={6} />
          </div>
        ))}
        <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Changing...' : '🔒 Change Password'}</button>
      </form>
    </div>
  );
}
