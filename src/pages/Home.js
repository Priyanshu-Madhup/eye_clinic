import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-background">
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <div className="hero-badge">🏥 Trusted Eye Care Since 2020</div>
          <h1>
            <span className="hero-title-main">Clear Vision,</span>
            <span className="hero-title-gradient">Bright Future</span>
          </h1>
          <p className="hero-subtitle">
            Experience world-class eye care with cutting-edge technology and compassionate experts
          </p>
          <div className="hero-buttons">
            <Link to="/services" className="btn btn-primary btn-glow">
              <span>Explore Services</span>
              <span className="btn-arrow">→</span>
            </Link>
            <Link to="/login?role=user" className="btn btn-secondary btn-outline">
              <span>👤</span>
              <span>Patient Portal</span>
            </Link>
            <Link to="/login?role=admin" className="btn btn-admin btn-outline">
              <span>⚙️</span>
              <span>Admin Access</span>
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">10,000+</span>
              <span className="stat-label">Happy Patients</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">15+</span>
              <span className="stat-label">Expert Doctors</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">99%</span>
              <span className="stat-label">Success Rate</span>
            </div>
          </div>
        </div>
        <div className="hero-scroll-indicator">
          <span>Scroll to explore</span>
          <div className="scroll-arrow">↓</div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Why Choose Us</span>
            <h2>Excellence in Every Aspect</h2>
            <p>Delivering exceptional eye care through innovation and dedication</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">👨‍⚕️</div>
                <div className="feature-circle"></div>
              </div>
              <h3>Expert Doctors</h3>
              <p>Board-certified ophthalmologists with decades of combined experience</p>
              <div className="feature-footer">
                <span className="feature-tag">Certified</span>
                <span className="feature-tag">Experienced</span>
              </div>
            </div>
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">🔬</div>
                <div className="feature-circle"></div>
              </div>
              <h3>Advanced Technology</h3>
              <p>State-of-the-art diagnostic and treatment equipment for precision care</p>
              <div className="feature-footer">
                <span className="feature-tag">Modern</span>
                <span className="feature-tag">Precise</span>
              </div>
            </div>
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">⏰</div>
                <div className="feature-circle"></div>
              </div>
              <h3>Flexible Scheduling</h3>
              <p>Convenient appointment times including evenings and weekends</p>
              <div className="feature-footer">
                <span className="feature-tag">24/7 Booking</span>
                <span className="feature-tag">Fast</span>
              </div>
            </div>
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">💙</div>
                <div className="feature-circle"></div>
              </div>
              <h3>Patient-Centered Care</h3>
              <p>Personalized treatment plans with compassionate, attentive service</p>
              <div className="feature-footer">
                <span className="feature-tag">Caring</span>
                <span className="feature-tag">Personal</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="services-preview">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Our Services</span>
            <h2>Comprehensive Eye Care Solutions</h2>
            <p>From routine check-ups to advanced treatments</p>
          </div>
          <div className="services-preview-grid">
            <div className="service-preview-card">
              <div className="service-preview-icon">👁️</div>
              <h4>Eye Examinations</h4>
              <p>Comprehensive vision testing and health screening</p>
            </div>
            <div className="service-preview-card">
              <div className="service-preview-icon">🥽</div>
              <h4>Contact Lenses</h4>
              <p>Expert fitting and ongoing care support</p>
            </div>
            <div className="service-preview-card">
              <div className="service-preview-icon">⚕️</div>
              <h4>Medical Treatment</h4>
              <p>Specialized care for eye diseases and conditions</p>
            </div>
            <div className="service-preview-card">
              <div className="service-preview-icon">✨</div>
              <h4>Advanced Surgery</h4>
              <p>Cutting-edge surgical procedures and techniques</p>
            </div>
          </div>
          <div className="services-preview-cta">
            <Link to="/services" className="btn btn-outline-primary">View All Services</Link>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="cta-background"></div>
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Transform Your Vision?</h2>
            <p>Take the first step towards clearer, healthier eyes today</p>
            <div className="cta-features">
              <div className="cta-feature">✓ Free Consultation</div>
              <div className="cta-feature">✓ Same-Day Appointments</div>
              <div className="cta-feature">✓ Flexible Payment Plans</div>
            </div>
            <Link to="/login" className="btn btn-large btn-glow">
              Schedule Your Appointment
              <span className="btn-arrow">→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
