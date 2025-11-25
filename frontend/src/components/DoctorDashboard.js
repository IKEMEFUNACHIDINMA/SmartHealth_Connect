import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { API_ENDPOINTS } from '../config/api';
import ChatInterface from './ChatInterface';
import './Dashboard.css';

const DoctorDashboard = () => {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [showChat, setShowChat] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchPatients();
    updateOnlineStatus(true);
    
    return () => {
      updateOnlineStatus(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchPatients = async () => {
    try {
      const response = await axios.get(API_ENDPOINTS.USERS.PATIENTS);
      setPatients(response.data);
    } catch (error) {
      console.error('Error fetching patients:', error);
    }
  };

  const updateOnlineStatus = async (isOnline) => {
    try {
      await axios.post(API_ENDPOINTS.USERS.UPDATE_ONLINE_STATUS(user.id, isOnline));
    } catch (error) {
      console.error('Error updating online status:', error);
    }
  };

  const handlePatientSelect = (patient) => {
    setSelectedPatient(patient);
    setShowChat(true);
  };

  const handleVideoCall = async (patientId) => {
    try {
      const response = await axios.post(
        API_ENDPOINTS.VIDEO.CREATE_ROOM(patientId, user.id)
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
        <h1>Smart Health Connect - Doctor Dashboard</h1>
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
          <h2>Patients</h2>
          <div className="user-list">
            {patients.map((patient) => (
              <div
                key={patient.id}
                className={`user-item ${selectedPatient?.id === patient.id ? 'selected' : ''}`}
                onClick={() => handlePatientSelect(patient)}
              >
                <div className="user-info">
                  <div className="user-avatar">
                    {patient.fullName?.charAt(0) || 'P'}
                  </div>
                  <div className="user-details">
                    <div className="user-name-row">
                      <span className="user-name-text">{patient.fullName || patient.username}</span>
                      {patient.online && <span className="online-indicator"></span>}
                    </div>
                  </div>
                </div>
                <button
                  className="video-call-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleVideoCall(patient.id);
                  }}
                >
                  📹
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="main-content">
          {showChat && selectedPatient ? (
            <ChatInterface
              currentUser={user}
              otherUser={selectedPatient}
              onBack={() => setShowChat(false)}
            />
          ) : (
            <div className="welcome-message">
              <h2>Welcome, Dr. {user?.fullName || user?.username}!</h2>
              <p>Select a patient from the list to start chatting or click the AI Assistant for reference.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;

