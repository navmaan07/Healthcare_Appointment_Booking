import React, { useContext, useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Stethoscope, User, LogOut, Menu, X } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className={`glass-nav ${isScrolled ? 'scrolled' : ''}`} style={{
      position: 'fixed', width: '100%', top: 0, zIndex: 100, transition: 'all 0.3s ease',
      padding: isScrolled ? '1rem 0' : '1.5rem 0'
    }}>
      <div className="container flex justify-between items-center">
        <Link to="/" className="flex items-center" style={{ textDecoration: 'none', color: 'white', gap: '0.5rem' }}>
          <Stethoscope size={32} color="var(--secondary-color)" />
          <span style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '1px' }}>MediBook</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md-flex" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <Link to="/" style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 500 }}>Home</Link>
          <Link to="/doctors" style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 500 }}>Find Doctors</Link>
          
          {user ? (
            <>
              <Link to="/dashboard" style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 500 }}>Dashboard</Link>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ color: 'var(--secondary-color)' }}>
                  <User size={18} style={{ display: 'inline', marginRight: '5px', verticalAlign: 'text-bottom' }} />
                  {user.name}
                </span>
                <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.4rem 1rem', fontSize: '0.9rem' }}>
                  <LogOut size={16} style={{ marginRight: '5px' }} /> Logout
                </button>
              </div>
            </>
          ) : (
            <div style={{ display: 'flex', gap: '1rem' }}>
              <Link to="/login" className="btn btn-outline" style={{ padding: '0.5rem 1.5rem' }}>Login</Link>
              <Link to="/register" className="btn btn-primary" style={{ padding: '0.5rem 1.5rem' }}>Sign Up</Link>
            </div>
          )}
        </div>

        {/* Mobile Toggle (Simple implementation) */}
        <div style={{ display: 'none' /* Implement mobile menu via css media queries later if needed */ }}>
          <Menu size={28} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
