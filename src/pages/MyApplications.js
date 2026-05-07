import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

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

const statusIcons = {
  pending: '⏳',
  reviewing: '👀',
  shortlisted: '⭐',
  interview: '🎙️',
  offered: '🎉',
  rejected: '❌',
  withdrawn: '↩️'
};

export default function MyApplications() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  // ✅ LOAD APPLICATIONS
  useEffect(() => {
    const fetchApps = async () => {
      try {
        const token = localStorage.getItem('token');

        const res = await axios.get(`${API}/applications/my-applications`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        console.log("Applications:", res.data);
        setApps(res.data);

      } catch (err) {
        console.error(err);
        toast.error('Failed to load applications');
      } finally {
        setLoading(false);
      }
    };

    fetchApps();
  }, []);

  // ✅ WITHDRAW APPLICATION
  const handleWithdraw = async (appId) => {
    if (!window.confirm('Are you sure?')) return;

    try {
      const token = localStorage.getItem('token');

      await axios.put(`${API}/applications/${appId}/withdraw`, {}, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setApps(prev =>
        prev.map(a =>
          a._id === appId ? { ...a, status: 'withdrawn' } : a
        )
      );

      toast.success('Application withdrawn');

    } catch (err) {
      console.error(err);
      toast.error('Failed to withdraw');
    }
  };

  const filtered =
    filter === 'all'
      ? apps
      : apps.filter(a => a.status === filter);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>My Applications ({apps.length})</h2>

      {/* FILTER */}
      <div style={{ marginBottom: 20 }}>
        {['all', 'pending', 'reviewing', 'shortlisted', 'interview', 'offered', 'rejected'].map(s => (
          <button key={s} onClick={() => setFilter(s)} style={{ marginRight: 10 }}>
            {s}
          </button>
        ))}
      </div>

      {/* LIST */}
      {filtered.length === 0 ? (
        <p>No applications found</p>
      ) : (
        filtered.map(app => (
          <div key={app._id} style={{ border: '1px solid #ccc', padding: 10, marginBottom: 10 }}>
            <h3>{app.job?.title || 'Job Removed'}</h3>

            <p>{app.job?.companyName} - {app.job?.location}</p>

            <p>{statusIcons[app.status]} {app.status}</p>

            <Link to={`/jobs/${app.job?._id}`}>View Job</Link>

            {!['withdrawn', 'rejected', 'offered'].includes(app.status) && (
              <button onClick={() => handleWithdraw(app._id)} style={{ marginLeft: 10 }}>
                Withdraw
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}