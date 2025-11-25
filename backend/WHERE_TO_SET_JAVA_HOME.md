# Where to Set JAVA_HOME

JAVA_HOME is **not a file in this project** - it's a **system environment variable** that needs to be set on your computer.

## Where JAVA_HOME is Set

### Windows

#### Option 1: System Environment Variables (Permanent - Recommended)
1. Press `Win + R`, type `sysdm.cpl`, press Enter
2. Click "Advanced" tab
3. Click "Environment Variables"
4. Under "User variables" or "System variables", click "New"
5. Variable name: `JAVA_HOME`
6. Variable value: `C:\Program Files\Java\jdk-17` (or your Java path)
7. Click OK, restart terminal

#### Option 2: PowerShell Profile (Permanent for PowerShell)
File location: `C:\Users\YourUsername\Documents\PowerShell\Microsoft.PowerShell_profile.ps1`

Add this line:
```powershell
$env:JAVA_HOME = "C:\Program Files\Java\jdk-17"
```

#### Option 3: Command Prompt (Temporary - this session only)
```cmd
set JAVA_HOME=C:\Program Files\Java\jdk-17
```

#### Option 4: PowerShell (Temporary - this session only)
```powershell
$env:JAVA_HOME = "C:\Program Files\Java\jdk-17"
```

### Git Bash / Linux / Mac

#### Option 1: ~/.bashrc (Permanent for Git Bash/Bash)
File location: `C:\Users\YourUsername\.bashrc` (or `~/.bashrc`)

Add this line:
```bash
export JAVA_HOME="/c/Program Files/Java/jdk-17"
# Or for Linux/Mac:
# export JAVA_HOME="/usr/lib/jvm/java-17-openjdk"
```

Then reload:
```bash
source ~/.bashrc
```

#### Option 2: ~/.bash_profile (Alternative)
File location: `C:\Users\YourUsername\.bash_profile`

Add:
```bash
export JAVA_HOME="/c/Program Files/Java/jdk-17"
```

#### Option 3: Terminal (Temporary - this session only)
```bash
export JAVA_HOME="/c/Program Files/Java/jdk-17"
```

### Mac (zsh)

File location: `~/.zshrc`

Add:
```bash
export JAVA_HOME=$(/usr/libexec/java_home -v 17)
```

## Quick Setup Script

I've created setup scripts that can help you find and set JAVA_HOME:

**Git Bash:**
```bash
cd backend
./setup-maven-wrapper.sh
```

**PowerShell:**
```powershell
cd backend
.\setup-maven-wrapper.ps1
```

These scripts will:
- Find your Java installation automatically
- Show you the command to set JAVA_HOME permanently
- Download Maven wrapper if needed

## Find Your Java Installation Path

**Windows:**
```powershell
where java
# Output example: C:\Program Files\Java\jdk-17\bin\java.exe
# JAVA_HOME should be: C:\Program Files\Java\jdk-17
```

**Git Bash/Linux/Mac:**
```bash
which java
# Output example: /usr/bin/java
# Then find the JDK:
readlink -f $(which java)
# JAVA_HOME is usually the parent of the parent directory
```

## Verify JAVA_HOME is Set

**Windows PowerShell:**
```powershell
echo $env:JAVA_HOME
```

**Git Bash/Linux/Mac:**
```bash
echo $JAVA_HOME
```

**Both:**
```bash
java -version  # Should work if Java is in PATH
```

## Summary

- ✅ **JAVA_HOME is NOT in a project file**
- ✅ **It's a system environment variable**
- ✅ **Set it in Windows System Settings (permanent)**
- ✅ **Or set it in ~/.bashrc for Git Bash (permanent)**
- ✅ **Or set it temporarily in your terminal session**
- ✅ **Use the setup scripts to auto-detect and set it**

## Recommended Approach

1. **Run the setup script** to find your Java path
2. **Set it permanently** using one of the methods above
3. **Restart your terminal**
4. **Verify it's set**: `echo $JAVA_HOME` (or `echo $env:JAVA_HOME` in PowerShell)

