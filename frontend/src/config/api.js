// API Configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';
const WS_URL = process.env.REACT_APP_WS_URL || 'http://localhost:8080';

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: `${API_BASE_URL}/api/auth/login`,
    REGISTER: `${API_BASE_URL}/api/auth/register`,
  },
  USERS: {
    ME: `${API_BASE_URL}/api/users/me`,
    DOCTORS: `${API_BASE_URL}/api/users/doctors`,
    PATIENTS: `${API_BASE_URL}/api/users/patients`,
    ONLINE: `${API_BASE_URL}/api/users/online`,
    UPDATE_ONLINE_STATUS: (userId, isOnline) => 
      `${API_BASE_URL}/api/users/${userId}/online?isOnline=${isOnline}`,
  },
  CHAT: {
    HISTORY: (userId1, userId2) => 
      `${API_BASE_URL}/api/chat/history?userId1=${userId1}&userId2=${userId2}`,
  },
  AI: {
    CHAT: `${API_BASE_URL}/api/ai/chat`,
  },
  VIDEO: {
    CREATE_ROOM: (patientId, doctorId) => 
      `${API_BASE_URL}/api/video/create-room?patientId=${patientId}&doctorId=${doctorId}`,
  },
  WEBSOCKET: {
    ENDPOINT: `${WS_URL}/ws`,
  },
};

export default API_ENDPOINTS;

