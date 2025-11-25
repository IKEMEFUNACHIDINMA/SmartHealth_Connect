#!/bin/bash
# Bash script to load .env file and run Spring Boot
# Usage: ./load-env.sh

if [ -f .env ]; then
    export $(cat .env | grep -v '^#' | xargs)
    echo "Environment variables loaded from .env file"
    ./mvnw spring-boot:run
else
    echo "Error: .env file not found in backend directory"
    echo "Please create a .env file with your configuration"
    exit 1
fi

