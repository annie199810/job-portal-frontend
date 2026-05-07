import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const API = "https://job-portal-backend-3vo4.onrender.com/api";

export default function SavedJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ LOAD SAVED JOBS
  useEffect(() => {
    const fetchSavedJobs = async () => {
      try {
        const token = localStorage.getItem('token');

        const res = await axios.get(`${API}/users/saved-jobs`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        console.log("Saved Jobs:", res.data);
        setJobs(res.data);

      } catch (err) {
        console.error(err);
        toast.error('Failed to load saved jobs');
      } finally {
        setLoading(false);
      }
    };

    fetchSavedJobs();
  }, []);

  // ✅ REMOVE SAVED JOB
  const handleRemove = async (jobId) => {
    try {
      const token = localStorage.getItem('token');

      await axios.post(`${API}/users/save-job/${jobId}`, {}, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setJobs(prev => prev.filter(j => j._id !== jobId));

      toast.success('Removed from saved jobs');

    } catch (err) {
      console.error(err);
      toast.error('Failed to remove');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Saved Jobs ({jobs.length})</h2>

      {jobs.length === 0 ? (
        <p>No saved jobs</p>
      ) : (
        jobs.map(job => (
          <div key={job._id} style={{ border: '1px solid #ccc', padding: 10, marginBottom: 10 }}>
            <h3>{job.title}</h3>
            <p>{job.companyName} - {job.location}</p>

            <Link to={`/jobs/${job._id}`}>View Job</Link>

            <button onClick={() => handleRemove(job._id)} style={{ marginLeft: 10 }}>
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}