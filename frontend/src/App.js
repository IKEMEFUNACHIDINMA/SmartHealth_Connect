import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import DoctorDashboard from './components/DoctorDashboard';
import PatientDashboard from './components/PatientDashboard';
import AIPage from './components/AIPage';
import VideoCall from './components/VideoCall';
import { AuthProvider, useAuth } from './context/AuthContext';
import './App.css';

const PrivateRoute = ({ children, requiredRole }) => {
  const { user, token, loading } = useAuth();
  
  if (loading) {
    return <div>Loading...</div>;
  }
  
  if (!token) {
    return <Navigate to="/login" />;
  }
  
  if (!user) {
    return <div>Loading user data...</div>;
  }
  
  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to={user?.role === 'ADMIN' ? '/doctor-dashboard' : '/patient-dashboard'} />;
  }
  
  return children;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route 
        path="/doctor-dashboard" 
        element={
          <PrivateRoute requiredRole="ADMIN">
            <DoctorDashboard />
          </PrivateRoute>
        } 
      />
      <Route 
        path="/patient-dashboard" 
        element={
          <PrivateRoute requiredRole="USER">
            <PatientDashboard />
          </PrivateRoute>
        } 
      />
      <Route 
        path="/ai-chat" 
        element={
          <PrivateRoute>
            <AIPage />
          </PrivateRoute>
        } 
      />
      <Route 
        path="/video-call/:roomId" 
        element={
          <PrivateRoute>
            <VideoCall />
          </PrivateRoute>
        } 
      />
      <Route path="/" element={<Navigate to="/login" />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;

