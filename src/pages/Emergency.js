import React from 'react';
import './Emergency.css';

const Emergency = () => {
  return (
    <div className="emergency-page">
      <section className="emergency-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content-emergency">
          <div className="ambulance-icon-large">🚑</div>
          <h1>24/7 Emergency Eye Care</h1>
          <p>Immediate expert care when you need it most</p>
          <a href="tel:+919558055510" className="emergency-call-btn">
            <span className="phone-icon">📞</span>
            <span>Call Now: +91 95580 55510</span>
          </a>
        </div>
      </section>

      <section className="when-to-call">
        <div className="container">
          <div className="section-header-emergency">
            <span className="section-badge-emergency">Recognize Emergency</span>
            <h2>When to Seek Immediate Help</h2>
            <p>Recognizing eye emergencies can save your vision</p>
          </div>

          <div className="emergency-symptoms-grid">
            <div className="symptom-card-emergency">
              <div className="symptom-icon-emergency">⚡</div>
              <h3>Sudden Flashes</h3>
              <p>Flashes of light or new floaters could indicate retinal detachment requiring immediate attention.</p>
              <div className="urgency-badge">Critical</div>
            </div>
            <div className="symptom-card-emergency">
              <div className="symptom-icon-emergency">✋</div>
              <h3>Severe Pain</h3>
              <p>Intense eye pain, especially when accompanied by redness or light sensitivity, requires immediate evaluation.</p>
              <div className="urgency-badge">Critical</div>
            </div>
            <div className="symptom-card-emergency">
              <div className="symptom-icon-emergency">👁️‍🗨️</div>
              <h3>Double Vision</h3>
              <p>Sudden onset of double vision could indicate serious neurological issues requiring immediate care.</p>
              <div className="urgency-badge">Critical</div>
            </div>
            <div className="symptom-card-emergency">
              <div className="symptom-icon-emergency">🩸</div>
              <h3>Eye Injury</h3>
              <p>Any trauma to the eye including cuts, punctures, or chemical exposure needs urgent attention.</p>
              <div className="urgency-badge urgent">Urgent</div>
            </div>
            <div className="symptom-card-emergency">
              <div className="symptom-icon-emergency">🔴</div>
              <h3>Sudden Vision Loss</h3>
              <p>Partial or complete loss of vision in one or both eyes is a medical emergency.</p>
              <div className="urgency-badge">Critical</div>
            </div>
            <div className="symptom-card-emergency">
              <div className="symptom-icon-emergency">💥</div>
              <h3>Foreign Object</h3>
              <p>Objects stuck in the eye or severe chemical burns require immediate professional care.</p>
              <div className="urgency-badge urgent">Urgent</div>
            </div>
          </div>
        </div>
      </section>

      <section className="emergency-protocol-section">
        <div className="container">
          <h2 className="protocol-title">Emergency Protocol</h2>
          <div className="protocol-steps-grid">
            <div className="protocol-step-card">
              <div className="step-number-large">1</div>
              <div className="step-icon-large">📞</div>
              <h3>Call Us</h3>
              <p>Contact our emergency line immediately</p>
              <div className="phone-number-display">+91 95580 55510</div>
            </div>
            <div className="protocol-step-card">
              <div className="step-number-large">2</div>
              <div className="step-icon-large">📋</div>
              <h3>Assessment</h3>
              <p>Quick evaluation by our emergency response team</p>
              <ul className="step-details">
                <li>Describe your symptoms</li>
                <li>Follow initial guidance</li>
                <li>Prepare for arrival</li>
              </ul>
            </div>
            <div className="protocol-step-card">
              <div className="step-number-large">3</div>
              <div className="step-icon-large">⚕️</div>
              <h3>Treatment</h3>
              <p>Immediate care from our specialized emergency team</p>
              <ul className="step-details">
                <li>Expert diagnosis</li>
                <li>Advanced equipment</li>
                <li>Rapid intervention</li>
              </ul>
            </div>
            <div className="protocol-step-card">
              <div className="step-number-large">4</div>
              <div className="step-icon-large">📝</div>
              <h3>Follow-up</h3>
              <p>Comprehensive care plan for recovery</p>
              <ul className="step-details">
                <li>Medication management</li>
                <li>Regular check-ups</li>
                <li>Recovery monitoring</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="first-aid-tips">
        <div className="container">
          <div className="section-header-emergency">
            <span className="section-badge-emergency">Before Help Arrives</span>
            <h2>First Aid Tips</h2>
            <p>What to do while waiting for professional care</p>
          </div>

          <div className="tips-grid">
            <div className="tip-card do">
              <div className="tip-icon">✅</div>
              <h4>DO</h4>
              <ul>
                <li>Keep the eye closed if injured</li>
                <li>Apply a cold compress for swelling</li>
                <li>Flush with clean water for chemicals</li>
                <li>Keep calm and lie down if possible</li>
                <li>Protect the eye with a shield</li>
              </ul>
            </div>
            <div className="tip-card dont">
              <div className="tip-icon">❌</div>
              <h4>DON'T</h4>
              <ul>
                <li>Rub or press on the injured eye</li>
                <li>Try to remove embedded objects</li>
                <li>Apply medication without guidance</li>
                <li>Use sharp instruments near the eye</li>
                <li>Delay seeking professional help</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-emergency">
        <div className="container">
          <div className="emergency-contact-box">
            <div className="ambulance-large">🚑</div>
            <h2>Need Immediate Help?</h2>
            <p>Our emergency team is available 24/7 to assist you</p>
            <div className="contact-methods">
              <a href="tel:+919558055510" className="contact-method-btn phone">
                <div className="method-content">
                  <span className="method-icon">📞</span>
                  <div className="method-text">
                    <span className="method-label">EMERGENCY HOTLINE</span>
                    <span className="method-value">+91 95580 55510</span>
                  </div>
                </div>
              </a>
              <div className="contact-method-btn email">
                <div className="method-content">
                  <span className="method-icon">✉️</span>
                  <div className="method-text">
                    <span className="method-label">EMAIL</span>
                    <span className="method-value">emergency@eyeclinic.com</span>
                  </div>
                </div>
              </div>
              <div className="contact-method-btn location">
                <div className="method-content">
                  <span className="method-icon">📍</span>
                  <div className="method-text">
                    <span className="method-label">LOCATION</span>
                    <span className="method-value">123 Eye Care Street, Medical District</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="emergency-map-section">
        <div className="container">
          <div className="section-header-emergency">
            <span className="section-badge-emergency">Find Us</span>
            <h2>Hospital Location</h2>
            <p>Get directions to our emergency department</p>
          </div>

          <div className="map-container-emergency">
            <div className="map-wrapper">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2176634547717!2d-73.98784368459395!3d40.748817779328676!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1635789987654!5m2!1sen!2sus"
                width="100%"
                height="450"
                style={{ border: 0, borderRadius: '20px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Hospital Location"
              ></iframe>
            </div>
            
            <div className="directions-info">
              <div className="info-card-emergency">
                <h3>🏥 Eye Clinic Emergency Department</h3>
                <p className="address">123 Eye Care Street, Medical District<br />City, State 12345</p>
                
                <div className="quick-info">
                  <div className="info-item">
                    <span className="info-icon">⏰</span>
                    <div>
                      <strong>Hours</strong>
                      <p>24/7 Emergency Services</p>
                    </div>
                  </div>
                  <div className="info-item">
                    <span className="info-icon">🚗</span>
                    <div>
                      <strong>Parking</strong>
                      <p>Free emergency parking available</p>
                    </div>
                  </div>
                  <div className="info-item">
                    <span className="info-icon">♿</span>
                    <div>
                      <strong>Accessibility</strong>
                      <p>Wheelchair accessible entrance</p>
                    </div>
                  </div>
                </div>

                <a 
                  href="https://www.google.com/maps/dir//Empire+State+Building,+20+W+34th+St,+New+York,+NY+10001/@40.748817,-73.9878437,17z" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="directions-button"
                >
                  <span className="directions-icon">🧭</span>
                  <span>Get Directions</span>
                  <span className="arrow-icon">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Emergency;
