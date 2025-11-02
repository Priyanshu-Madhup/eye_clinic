import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

const Login = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const roleParam = queryParams.get('role');
  
  const [isLogin, setIsLogin] = useState(true);
  const [loginMode, setLoginMode] = useState(roleParam || 'user'); // 'user' or 'admin'
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, register } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (roleParam) {
      setLoginMode(roleParam);
    }
  }, [roleParam]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      if (isLogin) {
        // Login
        await login({
          username: formData.username,
          password: formData.password,
        });
        navigate('/dashboard');
      } else {
        // Register
        if (formData.password !== formData.confirmPassword) {
          setError('Passwords do not match');
          setLoading(false);
          return;
        }
        
        await register({
          username: formData.username,
          email: formData.email,
          password: formData.password,
        });
        
        setSuccess('Registration successful! Please login.');
        setIsLogin(true);
        setFormData({
          username: '',
          email: '',
          password: '',
          confirmPassword: '',
        });
      }
    } catch (err) {
      setError(err.response?.data?.detail || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-card">
          {isLogin && (
            <div className="login-mode-switcher">
              <button
                className={loginMode === 'user' ? 'active' : ''}
                onClick={() => setLoginMode('user')}
              >
                👤 Patient Login
              </button>
              <button
                className={loginMode === 'admin' ? 'active' : ''}
                onClick={() => setLoginMode('admin')}
              >
                🔐 Admin Login
              </button>
            </div>
          )}
          
          <h2>{isLogin ? (loginMode === 'admin' ? 'Admin Login' : 'Patient Login') : 'Create Account'}</h2>
          <p className="login-subtitle">
            {isLogin 
              ? (loginMode === 'admin' ? 'Access admin dashboard' : 'Login to book your appointment')
              : 'Register to get started'}
          </p>

          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                placeholder="Enter your username"
              />
            </div>

            {!isLogin && (
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter your email"
                />
              </div>
            )}

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Enter your password"
              />
            </div>

            {!isLogin && (
              <div className="form-group">
                <label>Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  placeholder="Confirm your password"
                />
              </div>
            )}

            <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
              {loading ? 'Please wait...' : isLogin ? 'Login' : 'Register'}
            </button>
          </form>

          <div className="login-switch">
            {isLogin ? (
              <p>
                Don't have an account?{' '}
                <button onClick={() => setIsLogin(false)}>Register here</button>
              </p>
            ) : (
              <p>
                Already have an account?{' '}
                <button onClick={() => setIsLogin(true)}>Login here</button>
              </p>
            )}
          </div>

          {isLogin && (
            <div className="demo-credentials">
              <p><strong>Demo Credentials:</strong></p>
              {loginMode === 'admin' ? (
                <p>Username: <code>admin</code>, Password: <code>admin123</code></p>
              ) : (
                <p>Register a new account or use existing patient credentials</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
