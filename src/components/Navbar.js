import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          👁️ Eye Clinic
        </Link>
        <ul className="nav-menu">
          <li><Link to="/" className="nav-link">Home</Link></li>
          <li><Link to="/about" className="nav-link">About Us</Link></li>
          <li><Link to="/services" className="nav-link">Services</Link></li>
          <li><Link to="/location" className="nav-link">Location</Link></li>
          <li><Link to="/resources" className="nav-link">Resources</Link></li>
          {isAuthenticated() ? (
            <>
              <li><Link to="/dashboard" className="nav-link">Dashboard</Link></li>
              <li>
                <span className="nav-user">Welcome, {user?.username}</span>
              </li>
              <li>
                <button onClick={handleLogout} className="nav-btn logout-btn">
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/login" className="nav-btn login-btn">
                  Login
                </Link>
              </li>
            </>
          )}
          <li className="emergency-nav-item">
            <Link to="/emergency" className="emergency-nav-btn">
              <span className="ambulance-icon-nav">🚑</span>
              <span className="emergency-text-nav">Emergency</span>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
