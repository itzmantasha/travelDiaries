# Travel Website

## Overview
A dynamic and responsive travel website for booking tickets for various transport mediums, built with Angular (frontend) and Spring Boot (backend).

## Features
- Ticket booking for multiple transport mediums.
- Fully containerized with Docker.
- CI/CD pipeline using Jenkins.

## Setup Instructions

### Prerequisites
- Docker
- Jenkins

### Steps
1. Clone the repository.
2. Run `docker-compose up` to start the application.
3. Access the frontend at `http://localhost:4200` and backend at `http://localhost:8080`.

### CI/CD Pipeline
The Jenkins pipeline includes build, test, and deploy stages:
- Build scripts are in `jenkins/cicd/build/`.
- Test scripts are in `jenkins/cicd/test/`.
- Deploy scripts are in `jenkins/cicd/deploy/`.
