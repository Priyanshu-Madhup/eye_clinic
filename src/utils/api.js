import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const register = (userData) => api.post('/register', userData);
export const login = (credentials) => api.post('/login', credentials);

// User APIs
export const getCurrentUser = () => api.get('/users/me');
export const getAllUsers = () => api.get('/users');

// Appointment APIs
export const getAppointments = () => api.get('/appointments');
export const createAppointment = (appointmentData) => api.post('/appointments', appointmentData);
export const updateAppointment = (id, status) => api.put(`/appointments/${id}`, { status });
export const deleteAppointment = (id) => api.delete(`/appointments/${id}`);

// Service APIs
export const getServices = () => api.get('/services');
export const createService = (serviceData) => api.post('/services', serviceData);
export const updateService = (id, serviceData) => api.put(`/services/${id}`, serviceData);
export const deleteService = (id) => api.delete(`/services/${id}`);

// FAQ APIs
export const getFAQs = () => api.get('/faqs');
export const createFAQ = (faqData) => api.post('/faqs', faqData);
export const updateFAQ = (id, faqData) => api.put(`/faqs/${id}`, faqData);
export const deleteFAQ = (id) => api.delete(`/faqs/${id}`);

// AI Chat API
export const chatWithLiza = (message) => api.post('/chat', { message });

export default api;
