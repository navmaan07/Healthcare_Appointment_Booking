import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [isDoctor, setIsDoctor] = useState(false);
  const [specialization, setSpecialization] = useState('');
  const [experience, setExperience] = useState('');
  const [fees, setFees] = useState('');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const submitHandler = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const endpoint = isDoctor ? '/api/auth/register-doctor' : '/api/auth/register';
      const payload = isDoctor 
        ? { name, email, password, specialization, experience, fees }
        : { name, email, password, phone };

      const { data } = await axios.post(endpoint, payload);
      login(data, data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Error occurred during registration');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container animate-fade-in flex items-center justify-center" style={{ minHeight: '80vh', padding: '2rem 0' }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '500px', padding: '2.5rem' }}>
        <h2 className="text-center" style={{ marginBottom: '2rem', fontSize: '2rem' }}>Create Account</h2>
        {error && <div style={{ background: 'rgba(239, 68, 68, 0.2)', color: '#FCA5A5', padding: '0.75rem', borderRadius: '8px', marginBottom: '1.5rem', textAlign: 'center' }}>{error}</div>}
        
        <div style={{ display: 'flex', marginBottom: '1.5rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', padding: '0.25rem' }}>
          <button 
            type="button"
            style={{ flex: 1, padding: '0.5rem', border: 'none', background: !isDoctor ? 'var(--primary-color)' : 'transparent', color: 'white', borderRadius: '6px', cursor: 'pointer', transition: 'all 0.3s' }}
            onClick={() => setIsDoctor(false)}
          >
            Patient
          </button>
          <button 
            type="button"
            style={{ flex: 1, padding: '0.5rem', border: 'none', background: isDoctor ? 'var(--primary-color)' : 'transparent', color: 'white', borderRadius: '6px', cursor: 'pointer', transition: 'all 0.3s' }}
            onClick={() => setIsDoctor(true)}
          >
            Doctor
          </button>
        </div>

        <form onSubmit={submitHandler}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>

          {!isDoctor ? (
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input type="text" className="form-control" value={phone} onChange={(e) => setPhone(e.target.value)} required />
            </div>
          ) : (
            <>
              <div className="form-group">
                <label className="form-label">Specialization</label>
                <input type="text" className="form-control" value={specialization} onChange={(e) => setSpecialization(e.target.value)} placeholder="e.g., Cardiologist" required />
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Experience (Years)</label>
                  <input type="number" className="form-control" value={experience} onChange={(e) => setExperience(e.target.value)} required />
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Consultation Fee</label>
                  <input type="number" className="form-control" value={fees} onChange={(e) => setFees(e.target.value)} required />
                </div>
              </div>
            </>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
            {loading ? 'Creating account...' : 'Sign Up'}
          </button>
        </form>
        
        <p className="text-center mt-4" style={{ color: 'var(--text-muted)' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--secondary-color)', textDecoration: 'none' }}>Log In</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
