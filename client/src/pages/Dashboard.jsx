import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  // Doctor specific states
  const [availability, setAvailability] = useState('');
  const [updateMsg, setUpdateMsg] = useState('');

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } };
        const endpoint = user.role === 'doctor' ? '/api/appointments/doctor-appointments' : '/api/appointments/my-appointments';
        const { data } = await axios.get(endpoint, config);
        setAppointments(data);
      } catch (error) {
        console.error('Error fetching appointments', error);
      } finally {
        setLoading(false);
      }
    };
    if (user) {
      fetchAppointments();
    }
  }, [user]);

  const handleStatusUpdate = async (id, status) => {
    try {
      const config = { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } };
      await axios.put(`/api/appointments/${id}/status`, { status }, config);
      setAppointments(appointments.map(app => app._id === id ? { ...app, status } : app));
    } catch (error) {
      alert('Error updating status');
    }
  };

  const handleUpdateAvailability = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } };
      const slots = availability.split(',').map(s => s.trim());
      await axios.put('/api/doctors/availability', { availability: slots }, config);
      setUpdateMsg('Availability updated successfully');
      setTimeout(() => setUpdateMsg(''), 3000);
    } catch (error) {
      alert(error.response?.data?.message || error.message || 'Error updating availability');
    }
  };

  if (!user) return null;

  return (
    <div className="container animate-fade-in" style={{ padding: '2rem 0' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem' }}>Welcome, {user.name}</h1>
        <span style={{ padding: '0.5rem 1rem', background: 'rgba(79, 70, 229, 0.2)', color: 'var(--primary-color)', borderRadius: '20px', fontWeight: 600, textTransform: 'capitalize' }}>
          {user.role} Dashboard
        </span>
      </div>

      {user.role === 'doctor' && (
        <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Manage Availability</h2>
          {updateMsg && <div style={{ color: '#34D399', marginBottom: '1rem' }}>{updateMsg}</div>}
          <form onSubmit={handleUpdateAvailability} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
            <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
              <label className="form-label">Available Time Slots (comma separated)</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="e.g., 10:00 AM, 11:30 AM, 02:00 PM"
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary">Update</button>
          </form>
        </div>
      )}

      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Your Appointments</h2>
        {loading ? (
          <p>Loading appointments...</p>
        ) : appointments.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No appointments found.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--glass-border)', textAlign: 'left' }}>
                  <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Date</th>
                  <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Time</th>
                  <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>{user.role === 'doctor' ? 'Patient' : 'Doctor'}</th>
                  <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Status</th>
                  {user.role === 'doctor' && <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {appointments.map(app => (
                  <tr key={app._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '1rem' }}>{new Date(app.date).toLocaleDateString()}</td>
                    <td style={{ padding: '1rem' }}>{app.timeSlot}</td>
                    <td style={{ padding: '1rem' }}>
                      {user.role === 'doctor' ? app.patientId?.name : `Dr. ${app.doctorId?.name}`}
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{ 
                        padding: '0.25rem 0.75rem', 
                        borderRadius: '12px', 
                        fontSize: '0.85rem',
                        background: app.status === 'approved' ? 'rgba(52, 211, 153, 0.2)' : app.status === 'pending' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                        color: app.status === 'approved' ? '#34D399' : app.status === 'pending' ? '#F59E0B' : '#FCA5A5'
                      }}>
                        {app.status}
                      </span>
                    </td>
                    {user.role === 'doctor' && (
                      <td style={{ padding: '1rem', display: 'flex', gap: '0.5rem' }}>
                        {app.status === 'pending' && (
                          <button onClick={() => handleStatusUpdate(app._id, 'approved')} className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem', color: '#34D399', borderColor: '#34D399' }}>Approve</button>
                        )}
                        {app.status !== 'cancelled' && (
                          <button onClick={() => handleStatusUpdate(app._id, 'cancelled')} className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem', color: '#FCA5A5', borderColor: '#FCA5A5' }}>Cancel</button>
                        )}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
