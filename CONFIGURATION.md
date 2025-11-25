# Configuration Guide

This guide explains all the configuration options and dependencies you need to set up.

## Dependencies to Install

### Backend (Spring Boot)
All dependencies are managed by Maven and will be downloaded automatically when you run:
```bash
cd backend
mvn clean install
```

**Key Dependencies:**
- Spring Boot 3.1.5
- Spring Data MongoDB
- Spring WebSocket
- Spring Security
- JWT (JSON Web Tokens)
- Lombok
- WebFlux (for Gemini API calls)

### Frontend (React)
Install dependencies with:
```bash
cd frontend
npm install
```

**Key Dependencies:**
- React 18.2.0
- React Router DOM 6.16.0
- Axios 1.5.0
- Socket.IO Client / SockJS / STOMP.js (for WebSocket)
- Material-UI Icons

## Configuration Files

### Backend Configuration

#### 1. `.env` file (in `backend/` folder)
Create or edit `backend/.env`:

```env
# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/smarthealth
MONGODB_DATABASE=smarthealth

# Server Configuration
SERVER_PORT=8080

# Gemini AI API Key (REQUIRED)
# Get your API key from: https://makersuite.google.com/app/apikey
GEMINI_API_KEY=YOUR_API_KEY_HERE
```

**Important Notes:**
- **MONGODB_URI**: Change if your MongoDB is on a different host/port or requires authentication
  - Default: `mongodb://localhost:27017/smarthealth`
  - With auth: `mongodb://username:password@localhost:27017/smarthealth`
  - Remote: `mongodb://your-remote-host:27017/smarthealth`
  
- **SERVER_PORT**: Change if port 8080 is already in use
  - Default: `8080`
  
- **GEMINI_API_KEY**: **REQUIRED** - You must get this from Google AI Studio
  - Visit: https://makersuite.google.com/app/apikey
  - Sign in with Google account
  - Create a new API key
  - Copy and paste it here

#### 2. `application.properties` (already configured)
The file `backend/src/main/resources/application.properties` now uses environment variables with defaults.

### Frontend Configuration

#### 1. `.env` file (in `frontend/` folder)
Create or edit `frontend/.env`:

```env
# Backend API URL
REACT_APP_API_URL=http://localhost:8080

# WebSocket URL (usually same as API URL)
REACT_APP_WS_URL=http://localhost:8080
```

**Important Notes:**
- **REACT_APP_API_URL**: Change if your backend is running on a different host/port
  - Default: `http://localhost:8080`
  - If backend is on different machine: `http://your-backend-ip:8080`
  - For production: `https://your-api-domain.com`
  
- **REACT_APP_WS_URL**: Usually same as API URL
  - Default: `http://localhost:8080`
  - Must match your backend WebSocket endpoint

## Quick Setup Checklist

### Before Running:

1. **MongoDB**
   - [ ] MongoDB is installed
   - [ ] MongoDB is running (check with `mongod` or service status)
   - [ ] MongoDB URI is correct in `backend/.env`

2. **Backend**
   - [ ] Java 17+ is installed
   - [ ] Maven is installed
   - [ ] `backend/.env` file exists with correct values
   - [ ] Gemini API key is set in `backend/.env`

3. **Frontend**
   - [ ] Node.js 16+ is installed
   - [ ] `frontend/.env` file exists
   - [ ] API URL matches your backend URL

## Environment Variable Reference

### Backend Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `MONGODB_URI` | `mongodb://localhost:27017/smarthealth` | MongoDB connection string |
| `MONGODB_DATABASE` | `smarthealth` | MongoDB database name |
| `SERVER_PORT` | `8080` | Spring Boot server port |
| `GEMINI_API_KEY` | (none) | **REQUIRED** - Google Gemini API key |

### Frontend Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `REACT_APP_API_URL` | `http://localhost:8080` | Backend API base URL |
| `REACT_APP_WS_URL` | `http://localhost:8080` | WebSocket server URL |

**Note:** React environment variables must start with `REACT_APP_` to be accessible in the code.

## Common Configuration Scenarios

### Scenario 1: Local Development (Default)
```env
# backend/.env
MONGODB_URI=mongodb://localhost:27017/smarthealth
SERVER_PORT=8080
GEMINI_API_KEY=your_key_here

# frontend/.env
REACT_APP_API_URL=http://localhost:8080
REACT_APP_WS_URL=http://localhost:8080
```

### Scenario 2: MongoDB with Authentication
```env
# backend/.env
MONGODB_URI=mongodb://username:password@localhost:27017/smarthealth?authSource=admin
```

### Scenario 3: Remote MongoDB (MongoDB Atlas)
```env
# backend/.env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/smarthealth?retryWrites=true&w=majority
```

### Scenario 4: Different Backend Port
```env
# backend/.env
SERVER_PORT=3001

# frontend/.env
REACT_APP_API_URL=http://localhost:3001
REACT_APP_WS_URL=http://localhost:3001
```

### Scenario 5: Production Setup
```env
# backend/.env
MONGODB_URI=mongodb://production-db:27017/smarthealth
SERVER_PORT=8080
GEMINI_API_KEY=production_key_here

# frontend/.env
REACT_APP_API_URL=https://api.yourdomain.com
REACT_APP_WS_URL=wss://api.yourdomain.com
```

## Security Notes

1. **Never commit `.env` files** - They are already in `.gitignore`
2. **Use `.env.example`** - Commit example files with placeholder values
3. **Rotate API keys** - If a key is exposed, generate a new one
4. **Use different keys** - Use separate API keys for development and production

## Troubleshooting

### Backend won't start
- Check MongoDB is running: `mongod` or check service status
- Verify port 8080 is available: `netstat -an | findstr 8080` (Windows) or `lsof -i :8080` (Mac/Linux)
- Check Java version: `java -version` (should be 17+)

### Frontend can't connect to backend
- Verify backend is running on the URL in `REACT_APP_API_URL`
- Check CORS settings (already configured for localhost:3000)
- Check browser console for errors

### AI Assistant not working
- Verify `GEMINI_API_KEY` is set correctly in `backend/.env`
- Check backend logs for API errors
- Ensure you have internet connection
- Verify API key is valid at https://makersuite.google.com/app/apikey

### MongoDB connection issues
- Verify MongoDB is running
- Check connection string format
- For remote MongoDB, ensure firewall allows connections
- Check MongoDB logs for authentication errors

