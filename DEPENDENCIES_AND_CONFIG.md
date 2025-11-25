# Dependencies and Configuration Summary

## ✅ Dependencies - All Auto-Installed!

### Backend Dependencies (Maven)
**No manual installation needed!** All dependencies are in `backend/pom.xml` and will be downloaded automatically when you run:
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
- WebFlux (for Gemini API)

### Frontend Dependencies (npm)
**No manual installation needed!** All dependencies are in `frontend/package.json` and will be downloaded automatically when you run:
```bash
cd frontend
npm install
```

**Key Dependencies:**
- React 18.2.0
- React Router DOM 6.16.0
- Axios 1.5.0
- Socket.IO Client / SockJS / STOMP.js
- Material-UI Icons

## 🔧 Configuration Required

### 1. Backend Configuration (`backend/.env`)

**Create this file:** `backend/.env`

```env
MONGODB_URI=mongodb://localhost:27017/smarthealth
MONGODB_DATABASE=smarthealth
SERVER_PORT=8080
GEMINI_API_KEY=YOUR_API_KEY_HERE
```

**What to change:**
- ✅ **GEMINI_API_KEY** - **REQUIRED** - Get from https://makersuite.google.com/app/apikey
- ⚙️ **MONGODB_URI** - Only if MongoDB is on different host/port or needs authentication
- ⚙️ **SERVER_PORT** - Only if port 8080 is already in use

**Template file:** Copy `backend/env.example` to `backend/.env` and edit

### 2. Frontend Configuration (`frontend/.env`)

**Create this file:** `frontend/.env`

```env
REACT_APP_API_URL=http://localhost:8080
REACT_APP_WS_URL=http://localhost:8080
```

**What to change:**
- ⚙️ **REACT_APP_API_URL** - Only if backend runs on different URL
- ⚙️ **REACT_APP_WS_URL** - Usually same as API URL

**Template file:** Copy `frontend/env.example` to `frontend/.env` and edit

## 📋 Quick Checklist

### Before Running:

- [ ] **Java 17+** installed (`java -version`)
- [ ] **Node.js 16+** installed (`node -v`)
- [ ] **MongoDB** installed and running
- [ ] **Maven** installed (usually comes with IDE)
- [ ] **Gemini API Key** obtained from Google AI Studio
- [ ] **`backend/.env`** file created with API key
- [ ] **`frontend/.env`** file created (optional, defaults work)

### Files to Create:

1. **`backend/.env`** - Copy from `backend/env.example`
   - Must set: `GEMINI_API_KEY`
   - Optional: MongoDB URI, Server Port

2. **`frontend/.env`** - Copy from `frontend/env.example`
   - Optional: Only if backend is on different URL

## 🚀 Running with .env Files

### Backend (Windows):
```powershell
cd backend
.\load-env.ps1
```

### Backend (Linux/Mac):
```bash
cd backend
chmod +x load-env.sh
./load-env.sh
```

### Backend (Manual - Any OS):
```bash
cd backend
# Set environment variable first, then run
export GEMINI_API_KEY="your_key_here"  # Linux/Mac
# OR
$env:GEMINI_API_KEY="your_key_here"    # Windows PowerShell
mvn spring-boot:run
```

### Frontend:
```bash
cd frontend
npm install
npm start
# .env file is automatically loaded by React
```

## 🔐 Security Notes

- ✅ `.env` files are already in `.gitignore` - they won't be committed
- ✅ Use `.env.example` files as templates (these CAN be committed)
- ✅ Never commit actual API keys or passwords
- ✅ Use different API keys for development and production

## 📝 What Gets Installed Automatically

### When you run `mvn clean install`:
- Downloads all Spring Boot dependencies (~100MB first time)
- Compiles Java code
- No manual dependency installation needed!

### When you run `npm install`:
- Downloads all React dependencies (~200MB first time)
- Installs all packages from `package.json`
- No manual dependency installation needed!

## 🆘 Troubleshooting

**"Dependencies not found" errors:**
- Backend: Run `mvn clean install` again
- Frontend: Delete `node_modules` and run `npm install` again

**"Environment variable not found" errors:**
- Verify `.env` file exists in correct location
- Check file name is exactly `.env` (not `.env.txt`)
- For backend, use `load-env.ps1` or `load-env.sh` script
- Or set environment variables manually before running

**"API key not working":**
- Verify key is correct in `backend/.env`
- Check key is active at https://makersuite.google.com/app/apikey
- Ensure no extra spaces in `.env` file

## Summary

**You DON'T need to manually install:**
- ❌ Any Java libraries (Maven handles it)
- ❌ Any npm packages (npm handles it)
- ❌ Any other dependencies

**You DO need to:**
- ✅ Install Java, Node.js, MongoDB, Maven (one-time setup)
- ✅ Get Gemini API key (one-time)
- ✅ Create `.env` files (one-time per project)
- ✅ Run `mvn install` and `npm install` (downloads dependencies automatically)

That's it! Everything else is automatic. 🎉

