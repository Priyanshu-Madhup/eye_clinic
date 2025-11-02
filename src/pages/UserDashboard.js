import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getAppointments, createAppointment, deleteAppointment, getServices } from '../utils/api';
import './UserDashboard.css';

const UserDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('book');
  const [appointments, setAppointments] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState({ message: '', type: '' });

  const [formData, setFormData] = useState({
    patient_name: '',
    email: user?.email || '',
    phone: '',
    service: '',
    date: '',
    time: '',
  });

  useEffect(() => {
    fetchAppointments();
    fetchServices();
  }, []);

  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const response = await getAppointments();
      setAppointments(response.data);
    } catch (error) {
      showNotification('Error fetching appointments', 'error');
    } finally {
      setLoading(false);
    }
  };

  const fetchServices = async () => {
    try {
      const response = await getServices();
      setServices(response.data);
    } catch (error) {
      console.error('Error fetching services:', error);
    }
  };

  const showNotification = (message, type) => {
    setNotification({ message, type });
    setTimeout(() => setNotification({ message: '', type: '' }), 3000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createAppointment(formData);
      showNotification('Appointment booked successfully!', 'success');
      setFormData({
        patient_name: '',
        email: user?.email || '',
        phone: '',
        service: '',
        date: '',
        time: '',
      });
      fetchAppointments();
      setActiveTab('appointments');
    } catch (error) {
      showNotification('Error booking appointment', 'error');
    }
  };

  const handleCancelAppointment = async (id) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      try {
        await deleteAppointment(id);
        showNotification('Appointment cancelled', 'success');
        fetchAppointments();
      } catch (error) {
        showNotification('Error cancelling appointment', 'error');
      }
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      pending: 'badge-warning',
      approved: 'badge-success',
      rejected: 'badge-danger',
    };
    return <span className={`badge ${colors[status]}`}>{status}</span>;
  };

  const getMinDate = () => {
    const today = new Date();
    today.setDate(today.getDate() + 1); // Tomorrow
    return today.toISOString().split('T')[0];
  };

  return (
    <div className="user-dashboard">
      {notification.message && (
        <div className={`notification notification-${notification.type}`}>
          {notification.message}
        </div>
      )}

      <div className="dashboard-header">
        <h1>Welcome, {user?.username}!</h1>
        <p>Manage your appointments and profile</p>
      </div>

      <div className="dashboard-tabs">
        <button
          className={activeTab === 'book' ? 'active' : ''}
          onClick={() => setActiveTab('book')}
        >
          📅 Book Appointment
        </button>
        <button
          className={activeTab === 'appointments' ? 'active' : ''}
          onClick={() => setActiveTab('appointments')}
        >
          📋 My Appointments
        </button>
        <button
          className={activeTab === 'profile' ? 'active' : ''}
          onClick={() => setActiveTab('profile')}
        >
          👤 Profile
        </button>
      </div>

      <div className="dashboard-content">
        {activeTab === 'book' && (
          <div className="book-section">
            <div className="form-card">
              <h2>Book New Appointment</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <label>Patient Name *</label>
                  <input
                    type="text"
                    name="patient_name"
                    value={formData.patient_name}
                    onChange={handleChange}
                    required
                    placeholder="Enter patient name"
                  />
                </div>

                <div className="form-row">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter email"
                  />
                </div>

                <div className="form-row">
                  <label>Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="Enter phone number"
                  />
                </div>

                <div className="form-row">
                  <label>Service *</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a service</option>
                    {services.map((service) => (
                      <option key={service.id} value={service.name}>
                        {service.name} - {service.duration}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-row">
                  <label>Preferred Date *</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    min={getMinDate()}
                  />
                </div>

                <div className="form-row">
                  <label>Preferred Time *</label>
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a time</option>
                    <option value="09:00">09:00 AM</option>
                    <option value="10:00">10:00 AM</option>
                    <option value="11:00">11:00 AM</option>
                    <option value="12:00">12:00 PM</option>
                    <option value="13:00">01:00 PM</option>
                    <option value="14:00">02:00 PM</option>
                    <option value="15:00">03:00 PM</option>
                    <option value="16:00">04:00 PM</option>
                    <option value="17:00">05:00 PM</option>
                  </select>
                </div>

                <button type="submit" className="btn btn-primary btn-block">
                  Book Appointment
                </button>
              </form>
            </div>
          </div>
        )}

        {activeTab === 'appointments' && (
          <div className="appointments-section">
            <h2>My Appointments</h2>
            {loading ? (
              <div className="loading">Loading...</div>
            ) : appointments.length === 0 ? (
              <div className="empty-state">
                <p>You don't have any appointments yet.</p>
                <button className="btn btn-primary" onClick={() => setActiveTab('book')}>
                  Book Your First Appointment
                </button>
              </div>
            ) : (
              <div className="appointments-grid">
                {appointments.map((apt) => (
                  <div key={apt.id} className="appointment-card">
                    <div className="appointment-header">
                      <h3>{apt.service}</h3>
                      {getStatusBadge(apt.status)}
                    </div>
                    <div className="appointment-details">
                      <div className="detail-item">
                        <strong>Patient:</strong> {apt.patient_name}
                      </div>
                      <div className="detail-item">
                        <strong>Date:</strong> {apt.date}
                      </div>
                      <div className="detail-item">
                        <strong>Time:</strong> {apt.time}
                      </div>
                      <div className="detail-item">
                        <strong>Phone:</strong> {apt.phone}
                      </div>
                      <div className="detail-item">
                        <strong>Email:</strong> {apt.email}
                      </div>
                    </div>
                    <div className="appointment-actions">
                      {apt.status === 'pending' && (
                        <button
                          className="btn btn-cancel"
                          onClick={() => handleCancelAppointment(apt.id)}
                        >
                          Cancel Appointment
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="profile-section">
            <div className="profile-card">
              <h2>Profile Information</h2>
              <div className="profile-info">
                <div className="info-item">
                  <strong>Username:</strong>
                  <span>{user?.username}</span>
                </div>
                <div className="info-item">
                  <strong>Email:</strong>
                  <span>{user?.email}</span>
                </div>
                <div className="info-item">
                  <strong>Role:</strong>
                  <span className="badge badge-user">{user?.role}</span>
                </div>
                <div className="info-item">
                  <strong>Member Since:</strong>
                  <span>{new Date(user?.created_at).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
