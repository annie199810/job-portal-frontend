import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';

const API = "https://job-portal-backend-3vo4.onrender.com/api";

const statusColors = {
  pending: 'warning',
  reviewing: 'info',
  shortlisted: 'primary',
  interview: 'primary',
  offered: 'success',
  rejected: 'danger',
  withdrawn: 'gray'
};

export default function JobSeekerDashboard() {
  const { user } = useAuth();

  const [apps, setApps] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ LOAD DASHBOARD DATA
  useEffect(() => {
    const token = localStorage.getItem('token');

    Promise.all([
      axios.get(`${API}/applications/my-applications`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }),

      axios.get(`${API}/users/saved-jobs`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
    ])
      .then(([appsRes, savedRes]) => {
        console.log("Applications:", appsRes.data);
        console.log("Saved Jobs:", savedRes.data);

        setApps(appsRes.data);
        setSavedJobs(savedRes.data);
      })
      .catch(err => {
        console.log(err);
      })
      .finally(() => setLoading(false));
  }, []);

  // ✅ LOADING
  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner" />
      </div>
    );
  }

  // ✅ STATS
  const stats = [
    {
      label: 'Applied',
      count: apps.length,
      icon: '📋',
      color: '#6366f1'
    },
    {
      label: 'Shortlisted',
      count: apps.filter(a => a.status === 'shortlisted').length,
      icon: '⭐',
      color: '#06b6d4'
    },
    {
      label: 'Interviews',
      count: apps.filter(a => a.status === 'interview').length,
      icon: '🎙️',
      color: '#f59e0b'
    },
    {
      label: 'Offers',
      count: apps.filter(a => a.status === 'offered').length,
      icon: '🎉',
      color: '#10b981'
    },
    {
      label: 'Saved Jobs',
      count: savedJobs.length,
      icon: '❤️',
      color: '#ec4899'
    }
  ];

  return (
    <div className="container" style={{ padding: '40px 24px' }}>

      {/* ✅ WELCOME */}
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, marginBottom: 4 }}>
          Welcome back, {user?.name?.split(' ')[0]}! 👋
        </h1>

        <p style={{ color: 'var(--text-secondary)' }}>
          Here's your job search overview
        </p>
      </div>

      {/* ✅ STATS */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: 16,
          marginBottom: 40
        }}
      >
        {stats.map(({ label, count, icon, color }) => (
          <div
            key={label}
            className="card"
            style={{
              textAlign: 'center',
              padding: 24
            }}
          >
            <div style={{ fontSize: 32, marginBottom: 8 }}>
              {icon}
            </div>

            <div
              style={{
                fontSize: 32,
                fontWeight: 800,
                color,
                fontFamily: 'Syne, sans-serif'
              }}
            >
              {count}
            </div>

            <div
              style={{
                fontSize: 13,
                color: 'var(--text-secondary)',
                fontWeight: 500
              }}
            >
              {label}
            </div>
          </div>
        ))}
      </div>

      {/* ✅ QUICK ACTIONS */}
      <div
        style={{
          display: 'flex',
          gap: 12,
          marginBottom: 40,
          flexWrap: 'wrap'
        }}
      >
        <Link to="/jobs" className="btn btn-primary">
          🔍 Browse Jobs
        </Link>

        <Link to="/my-applications" className="btn btn-outline">
          📋 All Applications
        </Link>

        <Link to="/saved-jobs" className="btn btn-outline">
          ❤️ Saved Jobs
        </Link>

        <Link to="/profile" className="btn btn-outline">
          👤 Edit Profile
        </Link>
      </div>

      {/* ✅ MAIN CONTENT */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 24
        }}
      >

        {/* ✅ RECENT APPLICATIONS */}
        <div className="card">

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 20
            }}
          >
            <h3
              style={{
                fontSize: 18,
                fontFamily: 'Syne, sans-serif'
              }}
            >
              Recent Applications
            </h3>

            <Link
              to="/my-applications"
              style={{
                fontSize: 13,
                color: 'var(--accent)',
                fontWeight: 600
              }}
            >
              View All →
            </Link>
          </div>

          {apps.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '24px 0',
                color: 'var(--text-muted)'
              }}
            >
              <div style={{ fontSize: 40, marginBottom: 8 }}>
                📋
              </div>

              <p>No applications yet. Start applying!</p>
            </div>
          ) : (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 14
              }}
            >
              {apps.slice(0, 5).map(app => (
                <div
                  key={app._id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '12px 0',
                    borderBottom: '1px solid var(--border)'
                  }}
                >
                  <div>
                    <p
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        marginBottom: 2
                      }}
                    >
                      {app.job?.title || 'Job Removed'}
                    </p>

                    <p
                      style={{
                        fontSize: 13,
                        color: 'var(--text-muted)'
                      }}
                    >
                      {app.job?.companyName}
                    </p>
                  </div>

                  <span className={`badge badge-${statusColors[app.status]}`}>
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ✅ PROFILE COMPLETION */}
        <div className="card">

          <h3
            style={{
              fontSize: 18,
              fontFamily: 'Syne, sans-serif',
              marginBottom: 20
            }}
          >
            Profile Completion
          </h3>

          {[
            {
              label: 'Basic Info',
              done: !!(user?.name && user?.email)
            },
            {
              label: 'Phone Number',
              done: !!user?.phone
            },
            {
              label: 'Location',
              done: !!user?.location
            },
            {
              label: 'Bio / About',
              done: !!user?.bio
            },
            {
              label: 'Skills Added',
              done: user?.skills?.length > 0
            },
            {
              label: 'Resume URL',
              done: !!user?.resume
            },
            {
              label: 'LinkedIn Profile',
              done: !!user?.linkedIn
            },
            {
              label: 'GitHub Profile',
              done: !!user?.github
            }
          ].map(({ label, done }) => (
            <div
              key={label}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px 0',
                borderBottom: '1px solid var(--border)'
              }}
            >
              <span
                style={{
                  fontSize: 14,
                  color: done
                    ? 'var(--text-primary)'
                    : 'var(--text-muted)'
                }}
              >
                {label}
              </span>

              <span>
                {done ? '✅' : '⭕'}
              </span>
            </div>
          ))}

          <Link
            to="/profile"
            className="btn btn-primary"
            style={{
              marginTop: 16,
              justifyContent: 'center'
            }}
          >
            Complete Profile
          </Link>
        </div>
      </div>
    </div>
  );
}