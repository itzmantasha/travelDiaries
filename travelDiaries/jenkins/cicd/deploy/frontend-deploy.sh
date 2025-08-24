#!/bin/bash
echo "Deploying frontend..."
docker build -t travelwebsite-frontend ./frontend

docker run -d -p 4200:80 travelwebsite-frontend