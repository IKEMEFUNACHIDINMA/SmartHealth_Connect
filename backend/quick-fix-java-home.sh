#!/bin/bash
# Quick fix for JAVA_HOME - manually set it

echo "Finding Java installation..."

# Find Java executable
JAVA_EXE=$(which java 2>/dev/null)

if [ -z "$JAVA_EXE" ]; then
    echo "ERROR: Java not found in PATH"
    exit 1
fi

# Get full path
JAVA_EXE=$(readlink -f "$JAVA_EXE" 2>/dev/null || realpath "$JAVA_EXE" 2>/dev/null || echo "$JAVA_EXE")

# Convert to Git Bash path format
if [[ "$JAVA_EXE" == /c/* ]] || [[ "$JAVA_EXE" == /cygdrive/* ]]; then
    # Already in Git Bash format
    JAVA_DIR=$(dirname "$JAVA_EXE")
    JAVA_HOME=$(dirname "$JAVA_DIR")
elif [[ "$JAVA_EXE" == C:* ]] || [[ "$JAVA_EXE" == c:* ]]; then
    # Convert C:\ to /c/
    JAVA_EXE=$(echo "$JAVA_EXE" | sed 's|^[Cc]:|/c|' | sed 's|\\|/|g')
    JAVA_DIR=$(dirname "$JAVA_EXE")
    JAVA_HOME=$(dirname "$JAVA_DIR")
else
    # Unix-style path
    JAVA_DIR=$(dirname "$JAVA_EXE")
    JAVA_HOME=$(dirname "$JAVA_DIR")
fi

echo "Setting JAVA_HOME to: $JAVA_HOME"
export JAVA_HOME

# Verify
if [ -d "$JAVA_HOME/bin" ]; then
    echo "✓ JAVA_HOME set successfully!"
    echo ""
    echo "For this session, JAVA_HOME is now: $JAVA_HOME"
    echo ""
    echo "To make permanent, add to ~/.bashrc:"
    echo "export JAVA_HOME=\"$JAVA_HOME\""
else
    echo "WARNING: JAVA_HOME path might be incorrect"
    echo "Please set manually:"
    echo "export JAVA_HOME=\"/c/Program Files/Java/jdk-17\""
fi

