# Maven Wrapper - No Maven Installation Needed!

## ✅ Solution: Use Maven Wrapper

I've added the **Maven Wrapper** to your project. You don't need to install Maven anymore!

## How to Use

### Instead of `mvn`, use `./mvnw` (or `.\mvnw.cmd` on Windows)

**Before (doesn't work without Maven):**
```bash
mvn clean install
mvn spring-boot:run
```

**Now (works without installing Maven):**
```bash
# Linux/Mac/Git Bash:
./mvnw clean install
./mvnw spring-boot:run

# Windows CMD:
.\mvnw.cmd clean install
.\mvnw.cmd spring-boot:run

# Windows PowerShell:
.\mvnw.cmd clean install
.\mvnw.cmd spring-boot:run
```

## Updated Commands

### Backend Setup (First Time)
```bash
cd backend

# Linux/Mac/Git Bash:
./mvnw clean install

# Windows:
.\mvnw.cmd clean install
```

### Run Backend
```bash
cd backend

# Option 1: Use the helper script (recommended)
# Windows PowerShell:
.\load-env.ps1

# Linux/Mac:
./load-env.sh

# Option 2: Manual run
# Linux/Mac/Git Bash:
export GEMINI_API_KEY="your_key_here"
./mvnw spring-boot:run

# Windows PowerShell:
$env:GEMINI_API_KEY="your_key_here"
.\mvnw.cmd spring-boot:run
```

## What is Maven Wrapper?

The Maven Wrapper (`mvnw` or `mvnw.cmd`) is a script that:
- ✅ Downloads Maven automatically if needed
- ✅ Uses the correct Maven version for your project
- ✅ Works without installing Maven globally
- ✅ Ensures everyone uses the same Maven version

## Files Added

- `backend/mvnw` - Maven wrapper script (Linux/Mac/Git Bash)
- `backend/mvnw.cmd` - Maven wrapper script (Windows)
- `backend/.mvn/wrapper/maven-wrapper.properties` - Maven version config
- `backend/.mvn/wrapper/MavenWrapperDownloader.java` - Auto-download helper

## First Run

The first time you run `./mvnw`, it will:
1. Download Maven automatically (if not present)
2. Cache it in `.mvn/wrapper/`
3. Use it for all subsequent builds

This is a one-time download (~5MB).

## Alternative: Install Maven (Optional)

If you prefer to install Maven globally:

**Windows:**
1. Download from: https://maven.apache.org/download.cgi
2. Extract to `C:\Program Files\Apache\maven`
3. Add to PATH: `C:\Program Files\Apache\maven\bin`
4. Restart terminal

**Linux/Mac:**
```bash
# Ubuntu/Debian:
sudo apt-get install maven

# Mac (with Homebrew):
brew install maven
```

But you **don't need to** - the wrapper works perfectly!

## Summary

✅ **No Maven installation needed**
✅ **Use `./mvnw` instead of `mvn`**
✅ **Works on Windows, Linux, and Mac**
✅ **Automatically downloads Maven on first use**

Try it now:
```bash
cd backend
./mvnw --version    # Linux/Mac/Git Bash
# or
.\mvnw.cmd --version  # Windows
```

