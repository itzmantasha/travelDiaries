#!/bin/bash
echo "Deploying backend..."
docker build -t travelwebsite-backend ./backend
docker run -d -p 8080:8080 travelwebsite-backend