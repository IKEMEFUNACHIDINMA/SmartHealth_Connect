import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { API_ENDPOINTS } from '../config/api';
import ChatInterface from './ChatInterface';
import './Dashboard.css';

const PatientDashboard = () => {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [showChat, setShowChat] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchDoctors();
    updateOnlineStatus(true);
    
    return () => {
      updateOnlineStatus(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchDoctors = async () => {
    try {
      const response = await axios.get(API_ENDPOINTS.USERS.DOCTORS);
      setDoctors(response.data);
    } catch (error) {
      console.error('Error fetching doctors:', error);
    }
  };

  const updateOnlineStatus = async (isOnline) => {
    try {
      await axios.post(API_ENDPOINTS.USERS.UPDATE_ONLINE_STATUS(user.id, isOnline));
    } catch (error) {
      console.error('Error updating online status:', error);
    }
  };

  const handleDoctorSelect = (doctor) => {
    setSelectedDoctor(doctor);
    setShowChat(true);
  };

  const handleVideoCall = async (doctorId) => {
    try {
      const response = await axios.post(
        API_ENDPOINTS.VIDEO.CREATE_ROOM(user.id, doctorId)
      );
      navigate(`/video-call/${response.data.roomId}`);
    } catch (error) {
      console.error('Error creating video room:', error);
      alert('Failed to start video call');
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Smart Health Connect - Patient Dashboard</h1>
        <div className="header-actions">
          <button 
            className="ai-button"
            onClick={() => navigate('/ai-chat')}
            title="AI Health Assistant"
          >
            🤖 AI Assistant
          </button>
          <span className="user-name">{user?.fullName || user?.username}</span>
          <button onClick={logout} className="logout-btn">Logout</button>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="sidebar">
          <h2>Available Doctors</h2>
          <div className="user-list">
            {doctors.map((doctor) => (
              <div
                key={doctor.id}
                className={`user-item ${selectedDoctor?.id === doctor.id ? 'selected' : ''}`}
                onClick={() => handleDoctorSelect(doctor)}
              >
                <div className="user-info">
                  <div className="user-avatar">
                    {doctor.fullName?.charAt(0) || 'D'}
                  </div>
                  <div className="user-details">
                    <div className="user-name-row">
                      <span className="user-name-text">{doctor.fullName || doctor.username}</span>
                      {doctor.online && <span className="online-indicator"></span>}
                    </div>
                    {doctor.specialization && (
                      <span className="user-specialty">{doctor.specialization}</span>
                    )}
                  </div>
                </div>
                <button
                  className="video-call-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleVideoCall(doctor.id);
                  }}
                >
                  📹
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="main-content">
          {showChat && selectedDoctor ? (
            <ChatInterface
              currentUser={user}
              otherUser={selectedDoctor}
              onBack={() => setShowChat(false)}
            />
          ) : (
            <div className="welcome-message">
              <h2>Welcome, {user?.fullName || user?.username}!</h2>
              <p>Select a doctor from the list to start chatting or click the AI Assistant for immediate help.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;

