# Smart Health Connect - Backend

Spring Boot backend for the Smart Health Connect telemedicine platform.

## Prerequisites

- Java 17 or higher
- Maven 3.6+
- MongoDB (running on localhost:27017 by default)
- Google Gemini API Key

## Setup Instructions

### 1. Install Dependencies

All dependencies are managed by Maven and will be downloaded automatically:

```bash
cd backend
mvn clean install
```

### 2. Configure Environment Variables

**Option A: Using .env file (Recommended)**

Create a `.env` file in the `backend/` directory:

```env
MONGODB_URI=mongodb://localhost:27017/smarthealth
MONGODB_DATABASE=smarthealth
SERVER_PORT=8080
GEMINI_API_KEY=YOUR_ACTUAL_API_KEY_HERE
```

**Important:** Spring Boot doesn't automatically load `.env` files. You need to either:

1. **Use a .env loader** (recommended for development):
   - Install `dotenv-java` or use a Maven plugin
   - Or use an IDE plugin that loads .env files

2. **Set environment variables manually:**
   - Windows (PowerShell): `$env:GEMINI_API_KEY="your_key"`
   - Windows (CMD): `set GEMINI_API_KEY=your_key`
   - Linux/Mac: `export GEMINI_API_KEY=your_key`

3. **Use system environment variables** (production recommended)

**Option B: Direct Configuration**

Edit `src/main/resources/application.properties` directly (not recommended for sensitive data).

### 3. Get Gemini API Key

1. Visit: https://makersuite.google.com/app/apikey
2. Sign in with your Google account
3. Create a new API key
4. Copy the key and add it to your `.env` file or set as environment variable

### 4. Start MongoDB

Make sure MongoDB is running:
```bash
# Windows (if installed as service, it should auto-start)
# Or start manually:
mongod
```

### 5. Run the Application

```bash
mvn spring-boot:run
```

Or if you have environment variables set:
```bash
# Windows PowerShell
$env:GEMINI_API_KEY="your_key_here"; mvn spring-boot:run

# Linux/Mac
export GEMINI_API_KEY="your_key_here" && mvn spring-boot:run
```

The API will run on http://localhost:8080 (or the port specified in SERVER_PORT)

## Configuration

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `MONGODB_URI` | `mongodb://localhost:27017/smarthealth` | MongoDB connection string |
| `MONGODB_DATABASE` | `smarthealth` | MongoDB database name |
| `SERVER_PORT` | `8080` | Server port |
| `GEMINI_API_KEY` | (none) | **REQUIRED** - Google Gemini API key |

### MongoDB Connection Examples

- Local: `mongodb://localhost:27017/smarthealth`
- With auth: `mongodb://username:password@localhost:27017/smarthealth`
- Remote: `mongodb://remote-host:27017/smarthealth`
- MongoDB Atlas: `mongodb+srv://user:pass@cluster.mongodb.net/smarthealth`

## API Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/users/doctors` - Get all doctors
- `GET /api/users/patients` - Get all patients
- `GET /api/users/online` - Get online users
- `GET /api/chat/history` - Get chat history
- `POST /api/ai/chat` - Chat with AI
- `POST /api/video/create-room` - Create video call room

## WebSocket

- Endpoint: `/ws`
- Chat messages: `/app/chat.send`
- Subscribe: `/queue/messages/{userId}`

## Troubleshooting

**Application won't start:**
- Check MongoDB is running
- Verify Java version: `java -version` (should be 17+)
- Check port 8080 is available
- Verify environment variables are set correctly

**MongoDB connection errors:**
- Verify MongoDB is running
- Check connection string format
- For remote MongoDB, ensure firewall allows connections

**AI not working:**
- Verify `GEMINI_API_KEY` is set correctly
- Check backend logs for API errors
- Ensure internet connection is available
