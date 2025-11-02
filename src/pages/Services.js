import React, { useState, useEffect } from 'react';
import { getServices } from '../utils/api';
import { Link } from 'react-router-dom';
import './Services.css';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await getServices();
      setServices(response.data);
    } catch (error) {
      console.error('Error fetching services:', error);
    } finally {
      setLoading(false);
    }
  };

  // Additional service cards that are always shown
  const additionalServices = [
    {
      id: 'cataract-surgery',
      name: 'Cataract Surgery',
      description: 'Advanced surgical procedures to remove clouded lenses and restore clear vision with precision and care.',
      icon: '🔬',
      color: '#9B59B6',
      procedures: ['Pre-operative Assessment', 'Phacoemulsification', 'IOL Implantation', 'Post-operative Care'],
      duration: '30-45 minutes',
      recovery: '2-4 weeks',
    },
    {
      id: 'lasik-surgery',
      name: 'LASIK Surgery',
      description: 'State-of-the-art laser vision correction to reduce or eliminate dependence on glasses and contact lenses.',
      icon: '✨',
      color: '#3498DB',
      procedures: ['Corneal Mapping', 'Laser Reshaping', 'Flap Creation', 'Vision Stabilization'],
      duration: '15-20 minutes per eye',
      recovery: '24-48 hours',
    },
    {
      id: 'retinal-care',
      name: 'Retinal Care',
      description: 'Specialized diagnosis and treatment for retinal conditions including diabetic retinopathy and macular degeneration.',
      icon: '👁️',
      color: '#E74C3C',
      procedures: ['Retinal Imaging', 'OCT Scan', 'Fluorescein Angiography', 'Treatment Planning'],
      duration: '45-60 minutes',
      recovery: 'Varies by condition',
    },
    {
      id: 'pediatric-eye-care',
      name: 'Pediatric Eye Care',
      description: 'Comprehensive eye care for children including vision screening, amblyopia treatment, and pediatric glasses fitting.',
      icon: '👶',
      color: '#F39C12',
      procedures: ['Vision Screening', 'Eye Alignment Check', 'Prescription Glasses', 'Strabismus Treatment'],
      duration: '30-45 minutes',
      recovery: 'Immediate',
    },
    {
      id: 'dry-eye-treatment',
      name: 'Dry Eye Treatment',
      description: 'Advanced therapies for chronic dry eye syndrome including IPL treatment and specialty eye drops.',
      icon: '💧',
      color: '#1ABC9C',
      procedures: ['Tear Film Analysis', 'Meibomian Gland Assessment', 'IPL Therapy', 'Prescription Drops'],
      duration: '20-30 minutes',
      recovery: 'Immediate',
    },
    {
      id: 'emergency-care',
      name: 'Emergency Eye Care',
      description: 'Immediate treatment for eye injuries, infections, and urgent vision problems requiring prompt attention.',
      icon: '🚨',
      color: '#E67E22',
      procedures: ['Urgent Assessment', 'Foreign Body Removal', 'Infection Treatment', 'Trauma Care'],
      duration: 'Varies',
      recovery: 'Depends on condition',
    },
  ];

  const serviceDetails = {
    "Eye Examination": {
      icon: "🔍",
      color: "#4A90E2",
      procedures: ["Visual Acuity Test", "Refraction Assessment", "Eye Pressure Check"],
      recovery: "Immediate",
    },
    "Vision Testing": {
      icon: "👓",
      color: "#7B68EE",
      procedures: ["Color Vision Test", "Depth Perception", "Visual Field Test"],
      recovery: "Immediate",
    },
    "Contact Lens Fitting": {
      icon: "🔬",
      color: "#50C878",
      procedures: ["Eye Measurements", "Lens Selection", "Fitting Adjustment"],
      recovery: "1-2 days adaptation",
    },
    "Glaucoma Screening": {
      icon: "⚕️",
      color: "#FF6B6B",
      procedures: ["Tonometry Test", "Optic Nerve Exam", "Visual Field Analysis"],
      recovery: "Immediate",
    },
    "Cataract Consultation": {
      icon: "💊",
      color: "#FFA500",
      procedures: ["Lens Assessment", "Surgery Planning", "IOL Selection"],
      recovery: "2-4 weeks",
    },
  };

  return (
    <div className="services">
      <section className="services-hero">
        <div className="hero-overlay">
          <h1>Our Services</h1>
          <p>Comprehensive Eye Care Solutions with Advanced Technology</p>
        </div>
      </section>

      <section className="services-content">
        <div className="container">
          {loading ? (
            <div className="loading">Loading services...</div>
          ) : (
            <>
              <div className="services-grid">
                {services.map((service) => {
                  const details = serviceDetails[service.name] || {
                    icon: "👁️",
                    color: "#667eea",
                    procedures: ["Professional Consultation", "Detailed Examination"],
                    recovery: "Varies",
                  };

                  return (
                    <div 
                      key={service.id} 
                      className="service-card-modern"
                      onMouseEnter={() => setSelectedService(service.id)}
                      onMouseLeave={() => setSelectedService(null)}
                    >
                      <div className="service-card-header" style={{ background: details.color }}>
                        <div className="service-icon-large">{details.icon}</div>
                        <h3>{service.name}</h3>
                      </div>
                      
                      <div className="service-card-body">
                        <p className="service-description">{service.description}</p>
                        
                        <div className="service-procedures">
                          <h4>Procedures Include:</h4>
                          <ul>
                            {details.procedures.map((proc, index) => (
                              <li key={index}>
                                <span className="checkmark">✓</span> {proc}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="service-details-row">
                          <div className="detail-item">
                            <span className="detail-icon">⏰</span>
                            <div>
                              <span className="detail-label">Duration</span>
                              <span className="detail-value">{service.duration}</span>
                            </div>
                          </div>
                          
                          <div className="detail-item">
                            <span className="detail-icon">💚</span>
                            <div>
                              <span className="detail-label">Recovery</span>
                              <span className="detail-value">{details.recovery}</span>
                            </div>
                          </div>
                        </div>

                        <Link to="/login" className="schedule-btn">
                          Schedule Consultation
                        </Link>
                      </div>

                      {selectedService === service.id && (
                        <div className="service-card-overlay">
                          <span className="overlay-text">Click to Book</span>
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Additional Service Cards */}
                {additionalServices.map((service) => (
                  <div 
                    key={service.id} 
                    className="service-card-modern"
                    onMouseEnter={() => setSelectedService(service.id)}
                    onMouseLeave={() => setSelectedService(null)}
                  >
                    <div className="service-card-header" style={{ background: service.color }}>
                      <div className="service-icon-large">{service.icon}</div>
                      <h3>{service.name}</h3>
                    </div>
                    
                    <div className="service-card-body">
                      <p className="service-description">{service.description}</p>
                      
                      <div className="service-procedures">
                        <h4>Procedures Include:</h4>
                        <ul>
                          {service.procedures.map((proc, index) => (
                            <li key={index}>
                              <span className="checkmark">✓</span> {proc}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="service-details-row">
                        <div className="detail-item">
                          <span className="detail-icon">⏰</span>
                          <div>
                            <span className="detail-label">Duration</span>
                            <span className="detail-value">{service.duration}</span>
                          </div>
                        </div>
                        
                        <div className="detail-item">
                          <span className="detail-icon">💚</span>
                          <div>
                            <span className="detail-label">Recovery</span>
                            <span className="detail-value">{service.recovery}</span>
                          </div>
                        </div>
                      </div>

                      <Link to="/login" className="schedule-btn">
                        Schedule Consultation
                      </Link>
                    </div>

                    {selectedService === service.id && (
                      <div className="service-card-overlay">
                        <span className="overlay-text">Click to Book</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <section className="services-cta">
        <div className="container">
          <h2>Ready to Transform Your Vision?</h2>
          <p>Schedule an appointment with our expert team today</p>
          <Link to="/login" className="btn btn-large">Book Your Appointment</Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
