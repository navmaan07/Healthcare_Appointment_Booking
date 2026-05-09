import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { Search, MapPin, Clock, DollarSign } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [keyword, setKeyword] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const { data } = await axios.get(`/api/doctors?keyword=${keyword}`);
        setDoctors(data);
      } catch (error) {
        console.error('Error fetching doctors:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctors();
  }, [keyword]);

  const handleBook = async (doctorId, timeSlot) => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (user.role !== 'patient') {
      alert('Only patients can book appointments.');
      return;
    }
    
    try {
      const config = { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } };
      await axios.post('/api/appointments', {
        doctorId,
        date: selectedDate,
        timeSlot,
        reason: 'General Consultation'
      }, config);
      alert('Appointment booked successfully!');
      navigate('/dashboard');
    } catch (error) {
      alert(error.response?.data?.message || 'Error booking appointment');
    }
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '2rem 0' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Find a Doctor</h1>
        <div style={{ maxWidth: '600px', margin: '0 auto', position: 'relative' }}>
          <input 
            type="text" 
            className="form-control" 
            placeholder="Search by specialization (e.g., Cardiologist, Dentist)..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            style={{ paddingLeft: '3rem', borderRadius: '30px' }}
          />
          <Search size={20} color="var(--text-muted)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
        </div>
        <div style={{ maxWidth: '300px', margin: '1.5rem auto 0', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <label style={{ color: 'var(--text-muted)' }}>Select Date:</label>
          <input 
            type="date" 
            className="form-control" 
            value={selectedDate}
            min={new Date().toISOString().split('T')[0]}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className="text-center"><p>Loading doctors...</p></div>
      ) : doctors.length === 0 ? (
        <div className="text-center"><p>No doctors found matching your search.</p></div>
      ) : (
        <div className="grid grid-cols-3 gap-6">
          {doctors.map(doctor => (
            <div key={doctor._id} className="glass-panel hover-card-effect" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--primary-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold' }}>
                  {doctor.name.charAt(0)}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.2rem', margin: 0 }}>Dr. {doctor.name}</h3>
                  <p style={{ color: 'var(--secondary-color)', fontSize: '0.9rem', margin: 0 }}>{doctor.specialization}</p>
                </div>
              </div>
              
              <div style={{ marginBottom: '1.5rem', flex: 1 }}>
                <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                  <MapPin size={16} /> {doctor.experience} Years Experience
                </p>
                <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                  <DollarSign size={16} /> ${doctor.fees} Consultation Fee
                </p>
              </div>

              <div style={{ marginTop: 'auto' }}>
                <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Available Slots on {new Date(selectedDate).toLocaleDateString()}:</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
                  {doctor.availability && doctor.availability.length > 0 ? (
                    doctor.availability.map(slot => (
                      <button 
                        key={slot}
                        onClick={() => handleBook(doctor._id, slot)}
                        style={{ padding: '0.25rem 0.5rem', background: 'rgba(6, 182, 212, 0.1)', border: '1px solid var(--secondary-color)', color: 'var(--secondary-color)', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' }}
                      >
                        {slot}
                      </button>
                    ))
                  ) : (
                    <span style={{ fontSize: '0.8rem', color: '#FCA5A5' }}>No slots available</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Doctors;
