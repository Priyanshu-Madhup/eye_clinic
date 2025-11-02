import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about">
      <section className="about-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content-about">
          <span className="hero-badge-about">🏥 Est. 2020</span>
          <h1>About Eye Clinic</h1>
          <p>Your Trusted Partner in Eye Care Excellence</p>
        </div>
      </section>

      <section className="about-story">
        <div className="container">
          <div className="story-content">
            <div className="story-image">
              <div className="image-placeholder">
                <span className="placeholder-icon">🏥</span>
              </div>
            </div>
            <div className="story-text">
              <span className="section-badge">Our Story</span>
              <h2>Leading the Way in Eye Care Innovation</h2>
              <p>
                Since 2020, Eye Clinic has been at the forefront of comprehensive eye care,
                combining cutting-edge technology with compassionate service. Our state-of-the-art
                facility and expert team are dedicated to preserving and enhancing your vision.
              </p>
              <div className="story-highlights">
                <div className="highlight-item">
                  <span className="highlight-icon">✓</span>
                  <span>Board-Certified Specialists</span>
                </div>
                <div className="highlight-item">
                  <span className="highlight-icon">✓</span>
                  <span>Advanced Diagnostic Technology</span>
                </div>
                <div className="highlight-item">
                  <span className="highlight-icon">✓</span>
                  <span>Patient-Centered Approach</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mission-vision">
        <div className="container">
          <div className="mv-grid">
            <div className="mv-card mission-card">
              <div className="mv-icon">🎯</div>
              <h3>Our Mission</h3>
              <p>
                To provide comprehensive, compassionate eye care to our community through
                advanced technology, skilled professionals, and personalized attention that
                preserves and enhances vision for life.
              </p>
            </div>
            <div className="mv-card vision-card">
              <div className="mv-icon">👁️</div>
              <h3>Our Vision</h3>
              <p>
                To be the leading eye care provider, known for excellence in patient care,
                innovation in treatment, and dedication to improving lives through better
                vision and accessibility for all.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="team-section">
        <div className="container">
          <div className="section-header-center">
            <span className="section-badge">Our Team</span>
            <h2>Meet Our Expert Doctors</h2>
            <p>Board-certified specialists dedicated to your eye health</p>
          </div>
          <div className="team-grid">
            <div className="team-card">
              <div className="team-avatar-wrapper">
                <div className="team-avatar">👨‍⚕️</div>
                <div className="avatar-ring"></div>
              </div>
              <h3>Dr. John Smith</h3>
              <p className="team-role">Chief Ophthalmologist</p>
              <p className="team-bio">20+ years of experience in comprehensive eye care and surgical procedures</p>
              <div className="team-specialties">
                <span className="specialty-tag">Cataract Surgery</span>
                <span className="specialty-tag">LASIK</span>
              </div>
            </div>
            <div className="team-card">
              <div className="team-avatar-wrapper">
                <div className="team-avatar">👩‍⚕️</div>
                <div className="avatar-ring"></div>
              </div>
              <h3>Dr. Sarah Johnson</h3>
              <p className="team-role">Pediatric Eye Specialist</p>
              <p className="team-bio">Expert in children's vision care, development, and pediatric treatments</p>
              <div className="team-specialties">
                <span className="specialty-tag">Pediatric Care</span>
                <span className="specialty-tag">Strabismus</span>
              </div>
            </div>
            <div className="team-card">
              <div className="team-avatar-wrapper">
                <div className="team-avatar">👨‍⚕️</div>
                <div className="avatar-ring"></div>
              </div>
              <h3>Dr. Michael Chen</h3>
              <p className="team-role">Glaucoma Specialist</p>
              <p className="team-bio">Specialized in glaucoma diagnosis, management, and advanced treatments</p>
              <div className="team-specialties">
                <span className="specialty-tag">Glaucoma</span>
                <span className="specialty-tag">Retina Care</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="container">
          <div className="section-header-center">
            <span className="section-badge">Our Values</span>
            <h2>What We Stand For</h2>
            <p>The principles that guide everything we do</p>
          </div>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon-wrapper">
                <div className="value-icon">⭐</div>
              </div>
              <h4>Excellence</h4>
              <p>We strive for the highest standards in every aspect of patient care and treatment</p>
            </div>
            <div className="value-card">
              <div className="value-icon-wrapper">
                <div className="value-icon">💙</div>
              </div>
              <h4>Compassion</h4>
              <p>We treat every patient with care, empathy, and respect for their unique needs</p>
            </div>
            <div className="value-card">
              <div className="value-icon-wrapper">
                <div className="value-icon">🚀</div>
              </div>
              <h4>Innovation</h4>
              <p>We embrace new technologies and advanced techniques to deliver better outcomes</p>
            </div>
            <div className="value-card">
              <div className="value-icon-wrapper">
                <div className="value-icon">🤝</div>
              </div>
              <h4>Integrity</h4>
              <p>We maintain honesty, transparency, and ethical practices in all our interactions</p>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number-large">10,000+</div>
              <div className="stat-label-large">Happy Patients</div>
            </div>
            <div className="stat-card">
              <div className="stat-number-large">15+</div>
              <div className="stat-label-large">Expert Doctors</div>
            </div>
            <div className="stat-card">
              <div className="stat-number-large">5,000+</div>
              <div className="stat-label-large">Successful Surgeries</div>
            </div>
            <div className="stat-card">
              <div className="stat-number-large">99%</div>
              <div className="stat-label-large">Success Rate</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
