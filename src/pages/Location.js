import React from 'react';
import './Location.css';

const Location = () => {
  return (
    <div className="location">
      <section className="location-hero">
        <h1>Visit Us</h1>
        <p>Find Your Way to Eye Clinic</p>
      </section>

      <section className="location-content">
        <div className="container">
          <div className="location-grid">
            <div className="location-info">
              <h2>Our Location</h2>
              <div className="info-item">
                <div className="info-icon">📍</div>
                <div>
                  <h3>Address</h3>
                  <p>123 Vision Street<br />Medical Plaza, Suite 200<br />New York, NY 10001</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">📞</div>
                <div>
                  <h3>Phone</h3>
                  <p>(555) 123-4567</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">✉️</div>
                <div>
                  <h3>Email</h3>
                  <p>info@eyeclinic.com</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">🕐</div>
                <div>
                  <h3>Hours</h3>
                  <p>
                    Monday - Friday: 9:00 AM - 6:00 PM<br />
                    Saturday: 10:00 AM - 4:00 PM<br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>

            <div className="location-map">
              <iframe
                title="Eye Clinic Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9476519598093!2d-73.99185368459395!3d40.74844097932847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1635959937194!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: '10px' }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>

          <div className="parking-info">
            <h2>Parking Information</h2>
            <p>
              Free parking is available in the Medical Plaza parking garage.
              Enter from Vision Street and take a parking ticket at the gate.
              We validate parking for all patients - just bring your ticket to the reception desk.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Location;
