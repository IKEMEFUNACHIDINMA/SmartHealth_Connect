# Quick Setup Guide

## Prerequisites Checklist

- [ ] Java 17+ installed
- [ ] Node.js 16+ installed  
- [ ] MongoDB installed and running on localhost:27017
- [ ] Maven installed
- [ ] Google Gemini API Key (get from https://makersuite.google.com/app/apikey)

## Step-by-Step Setup

### 1. MongoDB Setup
Make sure MongoDB is running:
```bash
# Windows (if installed as service, it should auto-start)
# Or start manually:
mongod
```

### 2. Backend Setup

```bash
cd backend
```

Edit `src/main/resources/application.properties` and add your Gemini API key:
```properties
gemini.api.key=YOUR_ACTUAL_GEMINI_API_KEY_HERE
```

Build and run:
```bash
mvn clean install
mvn spring-boot:run
```

Backend will be available at: http://localhost:8080

### 3. Frontend Setup

Open a new terminal:
```bash
cd frontend
npm install
npm start
```

Frontend will be available at: http://localhost:3000

## Testing the Application

1. **Register a Doctor:**
   - Go to http://localhost:3000
   - Click "Register"
   - Use email ending with `@doctor.com` (e.g., `dr.smith@doctor.com`)
   - Fill in other details

2. **Register a Patient:**
   - Logout or open incognito window
   - Register with any other email (e.g., `patient@example.com`)

3. **Login and Test:**
   - Login as doctor → You'll see the Doctor Dashboard with patient list
   - Login as patient → You'll see the Patient Dashboard with doctor list
   - Click on a user to start chatting
   - Click "🤖 AI Assistant" button to test AI chat
   - Click video icon to test video call interface

## Project Structure

```
SmartHealth_Connect/
├── backend/
│   ├── src/main/java/com/smarthealth/
│   │   ├── controller/     # REST API controllers
│   │   ├── service/        # Business logic
│   │   ├── repository/     # MongoDB repositories
│   │   ├── model/          # Data models
│   │   ├── dto/            # Data transfer objects
│   │   └── config/         # Configuration classes
│   └── pom.xml             # Maven dependencies
│
└── frontend/
    ├── src/
    │   ├── components/     # React components
    │   ├── context/        # React context (Auth)
    │   └── App.js          # Main app component
    └── package.json        # npm dependencies
```

## Important Notes

- **Gemini API Key**: You MUST add your API key in `backend/src/main/resources/application.properties` for the AI assistant to work
- **MongoDB**: Must be running before starting the backend
- **Ports**: Backend uses 8080, Frontend uses 3000
- **Video Calls**: The current implementation is basic. For production, you'll need a proper WebRTC signaling server

## Troubleshooting

**Backend won't start:**
- Check if MongoDB is running
- Check if port 8080 is available
- Verify Java version (need 17+)

**Frontend won't start:**
- Run `npm install` again
- Check if port 3000 is available
- Clear node_modules and reinstall if needed

**AI Assistant not working:**
- Verify Gemini API key is set correctly
- Check backend logs for API errors
- Make sure you have internet connection

**Chat not working:**
- Check if WebSocket connection is established (check browser console)
- Verify backend is running
- Check CORS settings if needed

