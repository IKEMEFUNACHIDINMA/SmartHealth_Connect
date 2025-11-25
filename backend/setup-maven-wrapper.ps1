# PowerShell script to setup Maven Wrapper

Write-Host "Setting up Maven Wrapper..." -ForegroundColor Cyan

# Check if Java is installed
$javaCmd = Get-Command java -ErrorAction SilentlyContinue
if (-not $javaCmd) {
    Write-Host "ERROR: Java is not installed or not in PATH" -ForegroundColor Red
    Write-Host "Please install Java 17+ from: https://adoptium.net/" -ForegroundColor Yellow
    exit 1
}

Write-Host "Java found:" -ForegroundColor Green
java -version

# Find Java home
if (-not $env:JAVA_HOME) {
    Write-Host ""
    Write-Host "JAVA_HOME is not set. Attempting to find Java installation..." -ForegroundColor Yellow
    
    $javaPath = $javaCmd.Source
    if ($javaPath) {
        $javaDir = Split-Path $javaPath -Parent
        $javaHome = Split-Path $javaDir -Parent
        
        # Verify it's correct
        if ((Test-Path "$javaHome\bin\java.exe") -or (Test-Path "$javaHome\jre\bin\java.exe")) {
            Write-Host "Found Java at: $javaHome" -ForegroundColor Green
            $env:JAVA_HOME = $javaHome
            Write-Host ""
            Write-Host "To make this permanent, run in PowerShell:" -ForegroundColor Yellow
            Write-Host '[Environment]::SetEnvironmentVariable("JAVA_HOME", "'"$javaHome"'", "User")' -ForegroundColor Yellow
            Write-Host ""
        } else {
            Write-Host "Could not automatically detect JAVA_HOME" -ForegroundColor Red
            Write-Host "Please set JAVA_HOME manually:" -ForegroundColor Yellow
            Write-Host '$env:JAVA_HOME = "C:\Program Files\Java\jdk-17"' -ForegroundColor Yellow
            exit 1
        }
    } else {
        Write-Host "Could not find Java. Please set JAVA_HOME manually." -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "JAVA_HOME is set to: $env:JAVA_HOME" -ForegroundColor Green
}

# Create .mvn/wrapper directory if it doesn't exist
if (-not (Test-Path ".mvn\wrapper")) {
    New-Item -ItemType Directory -Path ".mvn\wrapper" -Force | Out-Null
}

# Download maven-wrapper.jar if it doesn't exist
if (-not (Test-Path ".mvn\wrapper\maven-wrapper.jar")) {
    Write-Host ""
    Write-Host "Downloading Maven Wrapper..." -ForegroundColor Cyan
    $wrapperUrl = "https://repo.maven.apache.org/maven2/io/takari/maven-wrapper/0.5.6/maven-wrapper-0.5.6.jar"
    
    try {
        Invoke-WebRequest -Uri $wrapperUrl -OutFile ".mvn\wrapper\maven-wrapper.jar" -UseBasicParsing
        Write-Host "Maven Wrapper downloaded successfully!" -ForegroundColor Green
    } catch {
        Write-Host "ERROR: Failed to download Maven Wrapper" -ForegroundColor Red
        Write-Host $_.Exception.Message -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "Maven Wrapper already exists." -ForegroundColor Green
}

Write-Host ""
Write-Host "Setup complete! You can now run:" -ForegroundColor Green
Write-Host "  .\mvnw.cmd clean install" -ForegroundColor Yellow
Write-Host "  .\mvnw.cmd spring-boot:run" -ForegroundColor Yellow

