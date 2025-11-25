# Quick Start Guide

## Step 1: Install Prerequisites

### Required Software:
- ✅ **Java 17+** - [Download](https://adoptium.net/)
- ✅ **Node.js 16+** - [Download](https://nodejs.org/)
- ✅ **MongoDB** - [Download](https://www.mongodb.com/try/download/community)
- ✅ **Maven** - Usually comes with IDE or [Download](https://maven.apache.org/download.cgi)

### Verify Installations:
```bash
java -version    # Should show 17 or higher
node -v          # Should show 16 or higher
npm -v           # Should show version
mvn -v           # Should show Maven version
mongod --version # Should show MongoDB version
```

## Step 2: Get Gemini API Key

1. Go to: https://makersuite.google.com/app/apikey
2. Sign in with Google account
3. Click "Create API Key"
4. Copy the key (you'll need it in Step 4)

## Step 3: Start MongoDB

```bash
# Windows (if installed as service, it auto-starts)
# Or manually:
mongod

# Linux/Mac
sudo systemctl start mongod
# or
mongod
```

## Step 4: Configure Backend

1. Navigate to backend folder:
```bash
cd backend
```

2. Create `.env` file:
```bash
# Windows (PowerShell)
New-Item .env

# Linux/Mac
touch .env
```

3. Edit `.env` file and add:
```env
MONGODB_URI=mongodb://localhost:27017/smarthealth
MONGODB_DATABASE=smarthealth
SERVER_PORT=8080
GEMINI_API_KEY=paste_your_api_key_here
```

4. Install dependencies and run:
```bash
# Option A: Use the load script (recommended)
# Windows:
.\load-env.ps1

# Linux/Mac:
chmod +x load-env.sh
./load-env.sh

# Option B: Set environment variable manually
# Windows PowerShell:
$env:GEMINI_API_KEY="your_key_here"
mvn clean install
mvn spring-boot:run

# Linux/Mac:
export GEMINI_API_KEY="your_key_here"
mvn clean install
mvn spring-boot:run
```

Backend should now be running on http://localhost:8080

## Step 5: Configure Frontend

1. Open a **new terminal** and navigate to frontend:
```bash
cd frontend
```

2. Create `.env` file:
```bash
# Windows (PowerShell)
New-Item .env

# Linux/Mac
touch .env
```

3. Edit `.env` file and add:
```env
REACT_APP_API_URL=http://localhost:8080
REACT_APP_WS_URL=http://localhost:8080
```

4. Install dependencies and run:
```bash
npm install
npm start
```

Frontend should now be running on http://localhost:3000

## Step 6: Test the Application

1. Open browser: http://localhost:3000
2. Register a doctor:
   - Email: `doctor@doctor.com`
   - Fill other details
3. Register a patient (in incognito or different browser):
   - Email: `patient@example.com`
   - Fill other details
4. Test features:
   - ✅ Chat between doctor and patient
   - ✅ Click "🤖 AI Assistant" to test AI
   - ✅ Click video icon to test video call

## Troubleshooting

### Backend won't start
- ✅ Check MongoDB is running: `mongod` or check service
- ✅ Verify Java 17+: `java -version`
- ✅ Check port 8080 is free
- ✅ Verify `.env` file exists and has `GEMINI_API_KEY`

### Frontend won't start
- ✅ Run `npm install` again
- ✅ Check Node.js version: `node -v` (should be 16+)
- ✅ Verify `.env` file exists

### Can't connect to backend
- ✅ Verify backend is running on http://localhost:8080
- ✅ Check `REACT_APP_API_URL` in frontend `.env` matches backend URL
- ✅ Check browser console for CORS errors

### AI not working
- ✅ Verify `GEMINI_API_KEY` is set in backend `.env`
- ✅ Check backend logs for API errors
- ✅ Ensure internet connection

## Files You Need to Configure

### Backend (`backend/.env`)
```env
MONGODB_URI=mongodb://localhost:27017/smarthealth
MONGODB_DATABASE=smarthealth
SERVER_PORT=8080
GEMINI_API_KEY=YOUR_KEY_HERE  ← REQUIRED
```

### Frontend (`frontend/.env`)
```env
REACT_APP_API_URL=http://localhost:8080
REACT_APP_WS_URL=http://localhost:8080
```

## Summary

**What you need to install:**
- Java 17+, Node.js 16+, MongoDB, Maven

**What you need to configure:**
- `backend/.env` - MongoDB URI and Gemini API Key
- `frontend/.env` - Backend API URL

**What runs automatically:**
- All dependencies install via `mvn install` and `npm install`
- No manual dependency installation needed!

For detailed configuration options, see `CONFIGURATION.md`

