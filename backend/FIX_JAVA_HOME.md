# Fix JAVA_HOME Error

## Problem
You're getting: `Warning: JAVA_HOME environment variable is not set.`

## Quick Fix

### Option 1: Run Setup Script (Recommended)

**In Git Bash:**
```bash
cd backend
chmod +x setup-maven-wrapper.sh
./setup-maven-wrapper.sh
```

**In PowerShell:**
```powershell
cd backend
.\setup-maven-wrapper.ps1
```

This script will:
- ✅ Find your Java installation
- ✅ Set JAVA_HOME automatically
- ✅ Download Maven Wrapper if needed

### Option 2: Set JAVA_HOME Manually

#### Find Java Installation

**Windows:**
```powershell
# Find Java path
where java
# Usually something like: C:\Program Files\Java\jdk-17\bin\java.exe
```

**Git Bash/Linux/Mac:**
```bash
# Find Java path
which java
# Usually something like: /usr/bin/java
```

#### Set JAVA_HOME

**Windows PowerShell (Temporary - this session only):**
```powershell
$env:JAVA_HOME = "C:\Program Files\Java\jdk-17"
# Or wherever your Java is installed
```

**Windows PowerShell (Permanent - for all sessions):**
```powershell
[Environment]::SetEnvironmentVariable("JAVA_HOME", "C:\Program Files\Java\jdk-17", "User")
# Restart terminal after this
```

**Git Bash (Temporary - this session only):**
```bash
export JAVA_HOME="/usr/lib/jvm/java-17-openjdk"
# Or wherever your Java is installed
```

**Git Bash (Permanent - add to ~/.bashrc):**
```bash
echo 'export JAVA_HOME="/usr/lib/jvm/java-17-openjdk"' >> ~/.bashrc
source ~/.bashrc
```

**Linux/Mac (Permanent):**
```bash
# Add to ~/.bashrc or ~/.zshrc
export JAVA_HOME=$(dirname $(dirname $(readlink -f $(which java))))
```

### Option 3: Use IDE (Easiest)

If you're using an IDE like IntelliJ IDEA or Eclipse:
- They usually set JAVA_HOME automatically
- Just run the application from the IDE
- Or use the IDE's built-in terminal

## Verify JAVA_HOME is Set

**Windows PowerShell:**
```powershell
echo $env:JAVA_HOME
java -version
```

**Git Bash/Linux/Mac:**
```bash
echo $JAVA_HOME
java -version
```

## Common Java Installation Paths

### Windows
- `C:\Program Files\Java\jdk-17`
- `C:\Program Files\Java\jdk-17.0.x`
- `C:\Program Files (x86)\Java\jdk-17`

### Linux
- `/usr/lib/jvm/java-17-openjdk-amd64`
- `/usr/lib/jvm/java-17-openjdk`
- `/opt/java/jdk-17`

### Mac
- `/Library/Java/JavaVirtualMachines/jdk-17.jdk/Contents/Home`
- `/usr/libexec/java_home -v 17` (run this to find it)

## After Setting JAVA_HOME

Try running Maven Wrapper again:

**Git Bash:**
```bash
cd backend
./mvnw clean install
```

**Windows CMD/PowerShell:**
```powershell
cd backend
.\mvnw.cmd clean install
```

## If Java is Not Installed

1. Download Java 17+ from: https://adoptium.net/
2. Install it
3. Make sure it's added to PATH
4. Restart your terminal
5. Run the setup script again

## Still Having Issues?

1. **Check Java version:**
   ```bash
   java -version
   ```
   Should show version 17 or higher

2. **Verify JAVA_HOME points to JDK (not JRE):**
   - JAVA_HOME should point to the JDK folder
   - Not the `bin` folder inside it
   - Example: `C:\Program Files\Java\jdk-17` ✅
   - Not: `C:\Program Files\Java\jdk-17\bin` ❌

3. **Restart terminal** after setting JAVA_HOME

4. **Use the setup script** - it handles everything automatically!

