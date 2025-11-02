import React, { useState, useEffect } from 'react';
import {
  getAppointments,
  updateAppointment,
  deleteAppointment,
  getAllUsers,
  getServices,
  createService,
  updateService,
  deleteService,
  getFAQs,
  createFAQ,
  updateFAQ,
  deleteFAQ,
} from '../utils/api';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('appointments');
  const [appointments, setAppointments] = useState([]);
  const [users, setUsers] = useState([]);
  const [services, setServices] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState({ message: '', type: '' });

  // Service form state
  const [serviceForm, setServiceForm] = useState({ name: '', description: '', duration: '' });
  const [editingService, setEditingService] = useState(null);

  // FAQ form state
  const [faqForm, setFaqForm] = useState({ question: '', answer: '' });
  const [editingFaq, setEditingFaq] = useState(null);

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'appointments') {
        const response = await getAppointments();
        setAppointments(response.data);
      } else if (activeTab === 'users') {
        const response = await getAllUsers();
        setUsers(response.data);
      } else if (activeTab === 'services') {
        const response = await getServices();
        setServices(response.data);
      } else if (activeTab === 'faqs') {
        const response = await getFAQs();
        setFaqs(response.data);
      }
    } catch (error) {
      showNotification('Error fetching data', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showNotification = (message, type) => {
    setNotification({ message, type });
    setTimeout(() => setNotification({ message: '', type: '' }), 3000);
  };

  const handleAppointmentAction = async (id, status) => {
    try {
      await updateAppointment(id, status);
      showNotification(`Appointment ${status}`, 'success');
      fetchData();
    } catch (error) {
      showNotification('Error updating appointment', 'error');
    }
  };

  const handleDeleteAppointment = async (id) => {
    if (window.confirm('Are you sure you want to delete this appointment?')) {
      try {
        await deleteAppointment(id);
        showNotification('Appointment deleted', 'success');
        fetchData();
      } catch (error) {
        showNotification('Error deleting appointment', 'error');
      }
    }
  };

  const handleServiceSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingService) {
        await updateService(editingService, serviceForm);
        showNotification('Service updated', 'success');
        setEditingService(null);
      } else {
        await createService(serviceForm);
        showNotification('Service created', 'success');
      }
      setServiceForm({ name: '', description: '', duration: '' });
      fetchData();
    } catch (error) {
      showNotification('Error saving service', 'error');
    }
  };

  const handleEditService = (service) => {
    setEditingService(service.id);
    setServiceForm({
      name: service.name,
      description: service.description,
      duration: service.duration,
    });
  };

  const handleDeleteService = async (id) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      try {
        await deleteService(id);
        showNotification('Service deleted', 'success');
        fetchData();
      } catch (error) {
        showNotification('Error deleting service', 'error');
      }
    }
  };

  const handleFaqSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingFaq) {
        await updateFAQ(editingFaq, faqForm);
        showNotification('FAQ updated', 'success');
        setEditingFaq(null);
      } else {
        await createFAQ(faqForm);
        showNotification('FAQ created', 'success');
      }
      setFaqForm({ question: '', answer: '' });
      fetchData();
    } catch (error) {
      showNotification('Error saving FAQ', 'error');
    }
  };

  const handleEditFaq = (faq) => {
    setEditingFaq(faq.id);
    setFaqForm({ question: faq.question, answer: faq.answer });
  };

  const handleDeleteFaq = async (id) => {
    if (window.confirm('Are you sure you want to delete this FAQ?')) {
      try {
        await deleteFAQ(id);
        showNotification('FAQ deleted', 'success');
        fetchData();
      } catch (error) {
        showNotification('Error deleting FAQ', 'error');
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

  return (
    <div className="admin-dashboard">
      {notification.message && (
        <div className={`notification notification-${notification.type}`}>
          {notification.message}
        </div>
      )}

      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p>Manage your clinic operations</p>
      </div>

      <div className="dashboard-tabs">
        <button
          className={activeTab === 'appointments' ? 'active' : ''}
          onClick={() => setActiveTab('appointments')}
        >
          📅 Appointments
        </button>
        <button
          className={activeTab === 'users' ? 'active' : ''}
          onClick={() => setActiveTab('users')}
        >
          👥 Users
        </button>
        <button
          className={activeTab === 'services' ? 'active' : ''}
          onClick={() => setActiveTab('services')}
        >
          🏥 Services
        </button>
        <button
          className={activeTab === 'faqs' ? 'active' : ''}
          onClick={() => setActiveTab('faqs')}
        >
          ❓ FAQs
        </button>
      </div>

      <div className="dashboard-content">
        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <>
            {activeTab === 'appointments' && (
              <div className="appointments-section">
                <h2>All Appointments ({appointments.length})</h2>
                <div className="table-responsive">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Patient Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Service</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {appointments.map((apt) => (
                        <tr key={apt.id}>
                          <td>{apt.id}</td>
                          <td>{apt.patient_name}</td>
                          <td>{apt.email}</td>
                          <td>{apt.phone}</td>
                          <td>{apt.service}</td>
                          <td>{apt.date}</td>
                          <td>{apt.time}</td>
                          <td>{getStatusBadge(apt.status)}</td>
                          <td className="actions">
                            {apt.status === 'pending' && (
                              <>
                                <button
                                  className="btn-sm btn-success"
                                  onClick={() => handleAppointmentAction(apt.id, 'approved')}
                                >
                                  Approve
                                </button>
                                <button
                                  className="btn-sm btn-danger"
                                  onClick={() => handleAppointmentAction(apt.id, 'rejected')}
                                >
                                  Reject
                                </button>
                              </>
                            )}
                            <button
                              className="btn-sm btn-delete"
                              onClick={() => handleDeleteAppointment(apt.id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div className="users-section">
                <h2>Registered Users ({users.length})</h2>
                <div className="table-responsive">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Username</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Created At</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr key={user.id}>
                          <td>{user.id}</td>
                          <td>{user.username}</td>
                          <td>{user.email}</td>
                          <td>
                            <span className={`badge ${user.role === 'admin' ? 'badge-admin' : 'badge-user'}`}>
                              {user.role}
                            </span>
                          </td>
                          <td>{new Date(user.created_at).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'services' && (
              <div className="services-section">
                <h2>Manage Services</h2>
                <div className="form-card">
                  <h3>{editingService ? 'Edit Service' : 'Add New Service'}</h3>
                  <form onSubmit={handleServiceSubmit}>
                    <div className="form-row">
                      <input
                        type="text"
                        placeholder="Service Name"
                        value={serviceForm.name}
                        onChange={(e) => setServiceForm({ ...serviceForm, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-row">
                      <textarea
                        placeholder="Description"
                        value={serviceForm.description}
                        onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-row">
                      <input
                        type="text"
                        placeholder="Duration (e.g., 30 minutes)"
                        value={serviceForm.duration}
                        onChange={(e) => setServiceForm({ ...serviceForm, duration: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-actions">
                      <button type="submit" className="btn btn-primary">
                        {editingService ? 'Update' : 'Add'} Service
                      </button>
                      {editingService && (
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={() => {
                            setEditingService(null);
                            setServiceForm({ name: '', description: '', duration: '' });
                          }}
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>
                </div>

                <div className="services-list">
                  {services.map((service) => (
                    <div key={service.id} className="service-item">
                      <div className="service-info">
                        <h4>{service.name}</h4>
                        <p>{service.description}</p>
                        <span className="service-duration">⏰ {service.duration}</span>
                      </div>
                      <div className="service-actions">
                        <button className="btn-sm btn-edit" onClick={() => handleEditService(service)}>
                          Edit
                        </button>
                        <button className="btn-sm btn-delete" onClick={() => handleDeleteService(service.id)}>
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'faqs' && (
              <div className="faqs-section">
                <h2>Manage FAQs</h2>
                <div className="form-card">
                  <h3>{editingFaq ? 'Edit FAQ' : 'Add New FAQ'}</h3>
                  <form onSubmit={handleFaqSubmit}>
                    <div className="form-row">
                      <input
                        type="text"
                        placeholder="Question"
                        value={faqForm.question}
                        onChange={(e) => setFaqForm({ ...faqForm, question: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-row">
                      <textarea
                        placeholder="Answer"
                        value={faqForm.answer}
                        onChange={(e) => setFaqForm({ ...faqForm, answer: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-actions">
                      <button type="submit" className="btn btn-primary">
                        {editingFaq ? 'Update' : 'Add'} FAQ
                      </button>
                      {editingFaq && (
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={() => {
                            setEditingFaq(null);
                            setFaqForm({ question: '', answer: '' });
                          }}
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>
                </div>

                <div className="faqs-list">
                  {faqs.map((faq) => (
                    <div key={faq.id} className="faq-item">
                      <div className="faq-info">
                        <h4>{faq.question}</h4>
                        <p>{faq.answer}</p>
                      </div>
                      <div className="faq-actions">
                        <button className="btn-sm btn-edit" onClick={() => handleEditFaq(faq)}>
                          Edit
                        </button>
                        <button className="btn-sm btn-delete" onClick={() => handleDeleteFaq(faq.id)}>
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
