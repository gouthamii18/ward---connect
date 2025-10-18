Ward-Connect — local development

This repository contains the frontend (Vite + React) and a backend (Spring Boot).

How to run locally

Frontend
1. Open a terminal in `Ward-Connect-main/Ward-Connect`
2. Install dependencies: `npm install`
3. Start dev server: `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass; npm run dev`

Backend
1. Java 11+ and Maven are required
2. Open a terminal in `Ward-Connect-main/backend`
3. Start backend: `mvn spring-boot:run`

Make repository available on another device

Option A — push to GitHub (recommended)
1. Create an empty repository on GitHub.
2. From this machine in the project root run:
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<youruser>/<repo>.git
   git push -u origin main

Option B — create a zip to transfer
1. Zip the repo folder and transfer via USB, cloud drive or scp.

Notes
- The frontend currently stores surveys/autos in browser localStorage for frontend-only persistence. If you want cross-device persistence, run the backend and configure the frontend to use the backend API.
- The backend uses an H2 file database that will persist to `backend/data/warddb.*` when Spring Boot is run with Java 11+.
