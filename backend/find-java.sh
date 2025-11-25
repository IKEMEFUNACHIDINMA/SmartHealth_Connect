#!/bin/bash
# Find actual Java JDK location

echo "Finding Java JDK..."

# Get the real Java path (not symlink)
JAVA_REAL=$(readlink -f $(which java) 2>/dev/null || realpath $(which java) 2>/dev/null || which java)

echo "Java executable: $JAVA_REAL"

# Go up directories to find JDK root
JAVA_DIR=$(dirname "$JAVA_REAL")
PARENT=$(dirname "$JAVA_DIR")

# Check if we're in a JDK structure
if [ -f "$PARENT/bin/javac" ] || [ -d "$PARENT/lib" ]; then
    JAVA_HOME="$PARENT"
elif [ -f "$JAVA_DIR/../bin/javac" ] || [ -d "$JAVA_DIR/../lib" ]; then
    JAVA_HOME=$(cd "$JAVA_DIR/.." && pwd)
else
    # Try common locations
    for path in "/c/Program Files/Java/jdk-17" "/c/Program Files/Java/jdk-17.0.12" "/c/Program Files/Eclipse Adoptium/jdk-17" "/c/Program Files/Java/jdk-17.0.12+8"; do
        if [ -d "$path" ] && [ -f "$path/bin/java.exe" ]; then
            JAVA_HOME="$path"
            break
        fi
    done
fi

if [ -z "$JAVA_HOME" ] || [ ! -d "$JAVA_HOME" ]; then
    echo "ERROR: Could not find JDK. Please set manually:"
    echo "export JAVA_HOME=\"/c/Program Files/Java/jdk-17\""
    exit 1
fi

echo "Found JDK at: $JAVA_HOME"
export JAVA_HOME
echo "JAVA_HOME set to: $JAVA_HOME"

