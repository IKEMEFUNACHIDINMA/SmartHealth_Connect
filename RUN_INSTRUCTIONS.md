# How to Run the Application

## Running Both Backend and Frontend Simultaneously

**Yes, you can and should run both at the same time!** You'll need **two terminal windows** - one for backend, one for frontend.

## Step-by-Step Instructions

### Prerequisites Check
Make sure you have:
- ✅ MongoDB running
- ✅ Java 17+ installed
- ✅ Node.js 16+ installed
- ✅ Gemini API key ready

### Step 1: Configure Environment Files

#### Backend Configuration
1. Navigate to `backend` folder
2. Copy `env.example` to `.env`:
   ```bash
   # Windows PowerShell
   Copy-Item env.example .env
   
   # Linux/Mac
   cp env.example .env
   ```
3. Edit `.env` and add your Gemini API key:
   ```env
   MONGODB_URI=mongodb://localhost:27017/smarthealth
   MONGODB_DATABASE=smarthealth
   SERVER_PORT=8080
   GEMINI_API_KEY=your_actual_api_key_here
   ```

#### Frontend Configuration (Optional - defaults work)
1. Navigate to `frontend` folder
2. Copy `env.example` to `.env`:
   ```bash
   # Windows PowerShell
   Copy-Item env.example .env
   
   # Linux/Mac
   cp env.example .env
   ```
3. Edit `.env` if needed (defaults work for local development):
   ```env
   REACT_APP_API_URL=http://localhost:8080
   REACT_APP_WS_URL=http://localhost:8080
   ```

### Step 2: Start MongoDB

Make sure MongoDB is running:

**Windows:**
- If installed as service, it should auto-start
- Or run manually: `mongod`

**Linux/Mac:**
```bash
sudo systemctl start mongod
# or
mongod
```

### Step 3: Start Backend (Terminal 1)

Open your first terminal/command prompt:

```bash
# Navigate to backend folder
cd backend

# Option A: Use the helper script (Recommended)
# Windows PowerShell:
.\load-env.ps1

# Linux/Mac:
chmod +x load-env.sh
./load-env.sh

# Option B: Manual setup
# First, install dependencies (first time only)
mvn clean install

# Then set environment variable and run
# Windows PowerShell:
$env:GEMINI_API_KEY="your_key_here"
mvn spring-boot:run

# Linux/Mac:
export GEMINI_API_KEY="your_key_here"
mvn spring-boot:run
```

**Wait for this message:** `Started SmartHealthConnectApplication in X seconds`

Backend is now running on **http://localhost:8080**

**Keep this terminal open!** Don't close it.

### Step 4: Start Frontend (Terminal 2)

Open a **NEW terminal/command prompt** (keep the backend terminal running):

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies (first time only)
npm install

# Start the development server
npm start
```

**Wait for:** The browser should automatically open to **http://localhost:3000**

If it doesn't open automatically, manually go to: http://localhost:3000

**Keep this terminal open too!**

### Step 5: Use the Application

1. **Register a Doctor:**
   - Email must end with `@doctor.com` (e.g., `dr.smith@doctor.com`)
   - Fill in other details
   - Click Register

2. **Register a Patient:**
   - Use any other email (e.g., `patient@example.com`)
   - Fill in other details
   - Click Register

3. **Test Features:**
   - Chat between doctor and patient
   - Click "🤖 AI Assistant" button
   - Click video icon for video call

## Visual Guide

```
Terminal 1 (Backend)          Terminal 2 (Frontend)
┌─────────────────────┐      ┌─────────────────────┐
│ cd backend          │      │ cd frontend         │
│ .\load-env.ps1      │      │ npm install         │
│                     │      │ npm start           │
│ [Backend running]   │      │ [Frontend running]  │
│ Port: 8080          │      │ Port: 3000         │
└─────────────────────┘      └─────────────────────┘
```

## Stopping the Application

1. **Stop Frontend:** Press `Ctrl+C` in Terminal 2
2. **Stop Backend:** Press `Ctrl+C` in Terminal 1
3. **Stop MongoDB:** Usually not needed (runs as service)

## Quick Commands Reference

### Backend
```bash
cd backend
.\load-env.ps1          # Windows (loads .env and runs)
./load-env.sh           # Linux/Mac (loads .env and runs)
# OR
mvn spring-boot:run     # Manual run (set env vars first)
```

### Frontend
```bash
cd frontend
npm install             # First time only
npm start               # Start development server
```

## Troubleshooting

### "Port 8080 already in use"
- Another application is using port 8080
- Change `SERVER_PORT` in `backend/.env` to a different port (e.g., 8081)
- Update `REACT_APP_API_URL` in `frontend/.env` to match

### "Port 3000 already in use"
- Another React app is running
- Press `Y` when prompted to use a different port
- Or kill the process using port 3000

### "Cannot connect to backend"
- Verify backend is running (check Terminal 1)
- Check `REACT_APP_API_URL` in `frontend/.env` matches backend URL
- Verify CORS is configured (already done in code)

### "MongoDB connection failed"
- Make sure MongoDB is running
- Check `MONGODB_URI` in `backend/.env`
- Verify MongoDB is accessible

### "AI not working"
- Check `GEMINI_API_KEY` is set in `backend/.env`
- Verify API key is valid
- Check backend logs for errors

## Development Workflow

1. **Start MongoDB** (usually runs as service)
2. **Start Backend** (Terminal 1) - runs on port 8080
3. **Start Frontend** (Terminal 2) - runs on port 3000
4. **Make changes** - Both will auto-reload
5. **Test in browser** - http://localhost:3000

## Pro Tips

- **Keep both terminals visible** - You'll see logs from both
- **Backend logs** show API calls and errors
- **Frontend logs** show React compilation and browser errors
- **Hot reload** - Both auto-reload when you save changes
- **First run** - `npm install` and `mvn clean install` may take a few minutes

## Summary

✅ **Two terminals needed:**
- Terminal 1: Backend (port 8080)
- Terminal 2: Frontend (port 3000)

✅ **Both run simultaneously** - This is the normal setup!

✅ **Access application at:** http://localhost:3000

