# Student Management System - Frontend

React + Vite frontend for a Java Spring Boot backend.

## Run
Requires Node.js 18 or newer. Start the backend (port 8080) first.

    cd frontend
    npm install
    npm run dev

Open http://localhost:5173

## API URL
Defaults to `http://localhost:8080/api/students`. To change it, copy `.env.example`
to `.env`, edit `VITE_API_BASE_URL`, and restart `npm run dev`.

## CORS
If the browser console shows a CORS error, put this in `.env` to use the Vite
dev proxy (no backend change needed):

    VITE_API_BASE_URL=/api/students

## Deploy
Set `VITE_API_BASE_URL` to the public HTTPS URL of the deployed backend, then run
`npm run build` and upload `dist/`. The proxy does not work in production, so the
deployed backend must allow the frontend's origin (CORS).
