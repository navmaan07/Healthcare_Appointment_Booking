import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, UserPlus, Shield, Star } from 'lucide-react';

const Home = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="container hero-section">
        <div className="hero-content">
          <div style={{ display: 'inline-block', padding: '0.5rem 1rem', background: 'rgba(6, 182, 212, 0.1)', color: 'var(--secondary-color)', borderRadius: '20px', marginBottom: '1.5rem', fontWeight: 600 }}>
            <Shield size={16} style={{ display: 'inline', marginRight: '5px', verticalAlign: 'middle' }} />
            Verified Healthcare Professionals
          </div>
          <h1 className="hero-title">Your Health,<br />Our Priority.</h1>
          <p className="hero-subtitle">
            Book appointments with the best doctors in your city. Experience seamless healthcare management with our modern, secure platform.
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <Link to="/doctors" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
              Find a Doctor
            </Link>
            <Link to="/register" className="btn btn-outline" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
              Register Now
            </Link>
          </div>
        </div>
        <div style={{ flex: 1, position: 'relative' }}>
          <div className="glass-panel" style={{ padding: '2rem', borderRadius: '50%', width: '400px', height: '400px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.2), rgba(6, 182, 212, 0.2))', border: '1px solid rgba(255,255,255,0.1)' }}>
            <Calendar size={150} color="var(--primary-color)" style={{ filter: 'drop-shadow(0 0 20px rgba(79, 70, 229, 0.5))' }} />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mb-8" style={{ marginTop: '4rem' }}>
        <h2 className="text-center" style={{ fontSize: '2.5rem', marginBottom: '3rem' }}>Why Choose MediBook?</h2>
        <div className="grid grid-cols-3 gap-6">
          <div className="glass-panel hover-card-effect" style={{ padding: '2rem', textAlign: 'center' }}>
            <UserPlus size={48} color="var(--secondary-color)" style={{ margin: '0 auto 1.5rem' }} />
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Top Specialists</h3>
            <p style={{ color: 'var(--text-muted)' }}>Access a wide network of verified and experienced healthcare professionals across various specialties.</p>
          </div>
          <div className="glass-panel hover-card-effect" style={{ padding: '2rem', textAlign: 'center' }}>
            <Calendar size={48} color="var(--primary-color)" style={{ margin: '0 auto 1.5rem' }} />
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Easy Booking</h3>
            <p style={{ color: 'var(--text-muted)' }}>Schedule your appointments instantly with our real-time availability calendar. No more waiting in lines.</p>
          </div>
          <div className="glass-panel hover-card-effect" style={{ padding: '2rem', textAlign: 'center' }}>
            <Star size={48} color="#F59E0B" style={{ margin: '0 auto 1.5rem' }} />
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Premium Care</h3>
            <p style={{ color: 'var(--text-muted)' }}>Experience a premium, user-friendly platform designed to make your healthcare journey smooth.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
