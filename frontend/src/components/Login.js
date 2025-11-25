import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { API_ENDPOINTS } from '../config/api';
import './Login.css';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    fullName: '',
    specialization: ''
  });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      if (isLogin) {
        const response = await axios.post(API_ENDPOINTS.AUTH.LOGIN, {
          email: formData.email,
          password: formData.password
        });

        console.log('Login response:', response.data);
        const { token, role, userId, email, username } = response.data;
        
        if (!token || !role) {
          setError('Invalid response from server');
          return;
        }

        login({ id: userId, email, username, role }, token);

        // Route based on role - use immediate navigation
        if (role === 'ADMIN') {
          navigate('/doctor-dashboard', { replace: true });
        } else {
          navigate('/patient-dashboard', { replace: true });
        }
      } else {
        const response = await axios.post(API_ENDPOINTS.AUTH.REGISTER, formData);
        
        console.log('Register response:', response.data);
        const { token, role, userId, email, username } = response.data;
        
        if (!token || !role) {
          setError('Invalid response from server');
          return;
        }

        login({ id: userId, email, username, role }, token);

        // Route based on role - use immediate navigation
        if (role === 'ADMIN') {
          navigate('/doctor-dashboard', { replace: true });
        } else {
          navigate('/patient-dashboard', { replace: true });
        }
      }
    } catch (err) {
      console.error('Auth error:', err);
      setError(err.response?.data?.message || err.response?.data || err.message || 'An error occurred');
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Smart Health Connect</h1>
        <h2>{isLogin ? 'Login' : 'Register'}</h2>
        
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <>
              <input
                type="text"
                name="username"
                placeholder="Username"
                value={formData.username}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </>
          )}
          
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />
          
          {!isLogin && (
            <input
              type="text"
              name="specialization"
              placeholder="Specialization (for doctors)"
              value={formData.specialization}
              onChange={handleChange}
            />
          )}

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            autoComplete="current-password"
            required
          />

          {!isLogin && (
            <small style={{ color: '#666', marginBottom: '10px', display: 'block' }}>
              Note: Use email ending with @doctor.com to register as a doctor
            </small>
          )}

          <button type="submit">{isLogin ? 'Login' : 'Register'}</button>
        </form>

        <p className="toggle-form">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? 'Register' : 'Login'}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;

