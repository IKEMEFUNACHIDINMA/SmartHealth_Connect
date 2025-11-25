# Smart Health Connect - AI-Enabled Telemedicine System

A comprehensive telemedicine platform integrating chat, video calls, and AI-based health symptom checkers to connect patients with doctors.

## Project Structure

```
SmartHealth_Connect/
├── backend/          # Spring Boot backend
└── frontend/         # React frontend
```

## Features

1. **Login/Registration System**
   - Username, email, and password authentication
   - Role-based routing (Doctors with @doctor.com email go to admin dashboard)

2. **AI Health Assistant**
   - Powered by Google Gemini AI
   - Symptom checker and health advice
   - First-aid prescriptions when appropriate
   - Accessible from both doctor and patient dashboards

3. **Real-time Chat**
   - WebSocket-based messaging
   - Chat interface with message history
   - Online status indicators (green circle)

4. **Video Call Interface**
   - WebRTC-based video calling
   - Room-based video sessions

5. **Two Dashboards**
   - **Doctor Dashboard**: View patients, chat, and video call
   - **Patient Dashboard**: View doctors, chat, and video call

## Quick Start

See `QUICK_START.md` for step-by-step setup instructions.

### Prerequisites

- Java 17 or higher
- Node.js 16 or higher
- MongoDB (running on localhost:27017)
- Maven
- Google Gemini API Key

### Quick Setup

1. **Get Gemini API Key**: https://makersuite.google.com/app/apikey

2. **Configure Backend**:
   - Create `backend/.env` file
   - Add your MongoDB URI and Gemini API key
   - See `backend/.env.example` for template

3. **Configure Frontend**:
   - Create `frontend/.env` file  
   - Add backend API URL
   - See `frontend/.env.example` for template

4. **Run Backend**:
   ```bash
   cd backend
   mvn clean install
   # Use load-env.ps1 (Windows) or load-env.sh (Linux/Mac) to load .env
   mvn spring-boot:run
   ```

5. **Run Frontend**:
   ```bash
   cd frontend
   npm install
   npm start
   ```

For detailed configuration, see `CONFIGURATION.md`

## Usage

1. **Register/Login**: 
   - For doctors: Use an email ending with `@doctor.com`
   - For patients: Use any other email

2. **Chat with Doctors/Patients**: 
   - Select a user from the sidebar
   - Start chatting in real-time

3. **AI Assistant**: 
   - Click the "🤖 AI Assistant" button in the header
   - Ask health-related questions or describe symptoms

4. **Video Calls**: 
   - Click the video icon next to a user
   - Allow camera/microphone permissions

## Technology Stack

### Backend
- Spring Boot 3.1.5
- Spring Data MongoDB
- Spring WebSocket (STOMP)
- Spring Security
- JWT Authentication
- Google Gemini AI API

### Frontend
- React 18
- React Router
- Axios
- SockJS & STOMP.js (WebSocket)
- Material-UI (for icons)
- WebRTC (for video calls)

## Notes

- The video call implementation is basic. For production, you'll need a proper signaling server (WebSocket) to establish peer connections.
- Make sure MongoDB is running before starting the backend.
- The AI assistant uses Google's Gemini API - ensure you have a valid API key.

