import React from 'react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>About JobSphere</h1>
          <p>Connecting talent with opportunity across India</p>
        </div>
      </div>

      <div className="container" style={{ padding: '60px 24px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center', marginBottom: 64 }}>
          <h2 style={{ fontSize: 32, marginBottom: 20 }}>Our Mission</h2>
          <p style={{ fontSize: 18, color: 'var(--text-secondary)', lineHeight: 1.8 }}>
            JobSphere was built to bridge the gap between talented professionals and great companies. We believe everyone deserves a fulfilling career, and every company deserves the right talent to grow.
          </p>
        </div>

        <div className="grid-3" style={{ marginBottom: 64 }}>
          {[
            { icon: '🎯', title: 'Smart Matching', desc: 'Our platform intelligently connects job seekers with the most relevant opportunities based on skills and experience.' },
            { icon: '🔒', title: 'Secure & Trusted', desc: 'Every employer is verified and every application is kept confidential. Your career journey is in safe hands.' },
            { icon: '⚡', title: 'Fast & Simple', desc: 'Apply in minutes, not hours. Our streamlined process gets your application in front of employers quickly.' },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>{icon}</div>
              <h3 style={{ fontSize: 20, marginBottom: 12 }}>{title}</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{desc}</p>
            </div>
          ))}
        </div>

        <div style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-2))', borderRadius: 24, padding: '60px', textAlign: 'center', color: 'white', marginBottom: 64 }}>
          <h2 style={{ fontSize: 32, marginBottom: 12 }}>Built with MERN Stack</h2>
          <p style={{ fontSize: 16, opacity: 0.9, marginBottom: 32 }}>This platform is powered by MongoDB, Express.js, React, and Node.js</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
            {['MongoDB', 'Express.js', 'React', 'Node.js', 'JWT Auth', 'REST API'].map(tech => (
              <span key={tech} style={{ padding: '8px 20px', background: 'rgba(255,255,255,0.2)', borderRadius: 20, fontSize: 14, fontWeight: 600 }}>{tech}</span>
            ))}
          </div>
        </div>

        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 28, marginBottom: 16 }}>Ready to get started?</h2>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn btn-primary" style={{ padding: '14px 32px', fontSize: 16 }}>Create Account</Link>
            <Link to="/jobs" className="btn btn-outline" style={{ padding: '14px 32px', fontSize: 16 }}>Browse Jobs</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
