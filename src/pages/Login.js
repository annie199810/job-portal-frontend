import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Welcome back, ${user.name}! 👋`);
      const paths = { jobseeker: '/dashboard/jobseeker', employer: '/dashboard/employer', admin: '/dashboard/admin' };
      navigate(paths[user.role] || '/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div style={{ width: '100%', maxWidth: 440 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 28, color: 'var(--accent)', marginBottom: 8 }}>
            Job<span style={{ color: 'var(--accent-2)' }}>Sphere</span>
          </div>
          <h1 style={{ fontSize: 26, marginBottom: 8 }}>Welcome back!</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Sign in to continue your journey</p>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                placeholder="your@email.com" required />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                placeholder="••••••••" required />
            </div>
            <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center', padding: '13px', fontSize: 15 }} disabled={loading}>
              {loading ? 'Signing in...' : '🚀 Sign In'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: 20, fontSize: 14, color: 'var(--text-secondary)' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: 'var(--accent)', fontWeight: 600 }}>Create one free →</Link>
          </div>
        </div>

        {/* Demo credentials */}
        <div style={{ marginTop: 16, padding: 16, background: 'var(--accent-light)', borderRadius: 12, fontSize: 13 }}>
          <strong style={{ color: 'var(--accent)' }}>Demo Accounts:</strong>
          <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 4, color: 'var(--text-secondary)' }}>
            <div>Job Seeker: seeker@demo.com / demo123</div>
            <div>Employer: employer@demo.com / demo123</div>
            <div>Admin: admin@demo.com / demo123</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'jobseeker', companyName: '' });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await register(form);
      toast.success(`Welcome to JobSphere, ${user.name}! 🎉`);
      const paths = { jobseeker: '/dashboard/jobseeker', employer: '/dashboard/employer' };
      navigate(paths[user.role] || '/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div style={{ width: '100%', maxWidth: 480 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 28, color: 'var(--accent)', marginBottom: 8 }}>
            Job<span style={{ color: 'var(--accent-2)' }}>Sphere</span>
          </div>
          <h1 style={{ fontSize: 26, marginBottom: 8 }}>Create your account</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Join thousands of professionals</p>
        </div>

        <div className="card">
          {/* Role Toggle */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 24, padding: 6, background: 'var(--bg-hover)', borderRadius: 12 }}>
            {[['jobseeker', '👤 Job Seeker'], ['employer', '🏢 Employer']].map(([role, label]) => (
              <button key={role} type="button" onClick={() => setForm(p => ({ ...p, role }))} style={{
                flex: 1, padding: '10px', borderRadius: 8, border: 'none', cursor: 'pointer',
                fontWeight: 600, fontSize: 14, transition: 'var(--transition)',
                background: form.role === role ? 'var(--accent)' : 'transparent',
                color: form.role === role ? 'white' : 'var(--text-secondary)',
                fontFamily: 'DM Sans, sans-serif'
              }}>{label}</button>
            ))}
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="form-group">
              <label>Full Name</label>
              <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                placeholder="John Doe" required />
            </div>
            {form.role === 'employer' && (
              <div className="form-group">
                <label>Company Name</label>
                <input value={form.companyName} onChange={e => setForm(p => ({ ...p, companyName: e.target.value }))}
                  placeholder="Your Company Name" required />
              </div>
            )}
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                placeholder="your@email.com" required />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                placeholder="Min 6 characters" minLength={6} required />
            </div>
            <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center', padding: '13px', fontSize: 15 }} disabled={loading}>
              {loading ? 'Creating account...' : '✨ Create Account'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: 20, fontSize: 14, color: 'var(--text-secondary)' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 600 }}>Sign in →</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
