#!/bin/bash
# Setup script for Maven Wrapper

echo "Setting up Maven Wrapper..."

# Check if Java is installed
if ! command -v java &> /dev/null; then
    echo "ERROR: Java is not installed or not in PATH"
    echo "Please install Java 17+ from: https://adoptium.net/"
    exit 1
fi

echo "Java found:"
java -version

# Find Java home
if [ -z "$JAVA_HOME" ]; then
    echo ""
    echo "JAVA_HOME is not set. Attempting to find Java installation..."
    
    # Try to find Java home - handle Windows paths with spaces
    JAVA_PATH=$(which java)
    if [ -n "$JAVA_PATH" ]; then
        # Get the full path, handling spaces
        JAVA_PATH=$(readlink -f "$JAVA_PATH" 2>/dev/null || realpath "$JAVA_PATH" 2>/dev/null || echo "$JAVA_PATH")
        
        # Convert to absolute path and get parent directories
        JAVA_DIR=$(dirname "$JAVA_PATH")
        JAVA_HOME=$(dirname "$JAVA_DIR")
        
        # Convert Windows path format for Git Bash
        # Handle both /c/ and C: formats, preserving spaces
        JAVA_HOME=$(echo "$JAVA_HOME" | sed 's|^[Cc]:|/c|' | sed 's|\\\\|/|g' | sed 's|\\|/|g')
        
        # Verify it's correct - check multiple possible locations
        if [ -f "$JAVA_HOME/bin/java" ] || [ -f "$JAVA_HOME/bin/java.exe" ] || [ -f "$JAVA_HOME/jre/bin/java" ] || [ -d "$JAVA_HOME/bin" ]; then
            echo "Found Java at: $JAVA_HOME"
            export JAVA_HOME
            echo ""
            echo "To make this permanent, add to your ~/.bashrc:"
            echo "export JAVA_HOME=\"$JAVA_HOME\""
            echo ""
        else
            echo "Could not automatically detect JAVA_HOME"
            echo "Please set JAVA_HOME manually:"
            echo "export JAVA_HOME=/path/to/java"
            exit 1
        fi
    else
        echo "Could not find Java. Please set JAVA_HOME manually."
        exit 1
    fi
else
    echo "JAVA_HOME is set to: $JAVA_HOME"
fi

# Create .mvn/wrapper directory if it doesn't exist
mkdir -p .mvn/wrapper

# Download maven-wrapper.jar if it doesn't exist
if [ ! -f ".mvn/wrapper/maven-wrapper.jar" ]; then
    echo ""
    echo "Downloading Maven Wrapper..."
    WRAPPER_URL="https://repo.maven.apache.org/maven2/io/takari/maven-wrapper/0.5.6/maven-wrapper-0.5.6.jar"
    
    if command -v curl &> /dev/null; then
        curl -L -o .mvn/wrapper/maven-wrapper.jar "$WRAPPER_URL"
    elif command -v wget &> /dev/null; then
        wget -O .mvn/wrapper/maven-wrapper.jar "$WRAPPER_URL"
    else
        echo "ERROR: Neither curl nor wget found. Cannot download Maven Wrapper."
        echo "Please install curl or wget, or download manually:"
        echo "$WRAPPER_URL"
        exit 1
    fi
    
    if [ -f ".mvn/wrapper/maven-wrapper.jar" ]; then
        echo "Maven Wrapper downloaded successfully!"
    else
        echo "ERROR: Failed to download Maven Wrapper"
        exit 1
    fi
else
    echo "Maven Wrapper already exists."
fi

echo ""
echo "Setup complete! You can now run:"
echo "  ./mvnw clean install"
echo "  ./mvnw spring-boot:run"

