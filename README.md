# PixelDesk

A cozy productivity dashboard with a React frontend and a PostgreSQL backend.

PixelDesk combines tasks, habits, goals, budget tracking, journal notes, focus sessions, reminders, and a virtual pet in one app.

## Features

- Multi-page workspace: dashboard, calendar, tasks, kanban, focus, journal, habits, goals, budget, weekly review, and more
- PostgreSQL-backed tasks with JWT auth
- Local persistence for non-task modules
- Keyboard shortcuts for fast navigation and actions
- Command palette and universal search
- Pixel-style UI and pet companion interactions

## Tech Stack

- Frontend: React 18, Vite 5
- Backend: Node.js, Express, PostgreSQL
- Security: Helmet, CORS, rate limiting, JWT, bcrypt

## Project Structure

- src/App.jsx: main app shell, page routing, global state, persistence hooks
- src/components/: reusable UI and layout components
- src/pages/: page-level features
- src/utils/: helpers, storage, API client
- backend/src/: API server, routes, middleware, db scripts
- backend/sql/: database migrations

## Requirements

- Node.js 18+ recommended
- npm 9+ recommended
- PostgreSQL 14+ recommended

## Frontend Setup

1. Open terminal in this folder:
   - C:/Users/your-path/PixelDesk-v2/pixeldesk
2. Install dependencies:
   - npm install
3. Start dev server:
   - npm run dev
4. Open the URL shown in terminal (default: http://localhost:5173)

If npm is not recognized in PowerShell, reopen terminal after Node install or run npm by full path:

- C:/Program Files/nodejs/npm.cmd install
- C:/Program Files/nodejs/npm.cmd run dev

## Backend Setup

1. Open terminal in backend folder:
   - C:/Users/your-path/PixelDesk-v2/pixeldesk/backend
2. Install dependencies:
   - npm install
3. Configure env:
   - copy backend/.env.example to backend/.env and update values
4. Create database:
   - npm run db:create
5. Run migrations:
   - npm run migrate
6. Start backend:
   - npm run dev

Backend default URL:
- http://localhost:4000

Frontend API env:
- Create/update C:/Users/your-path/PixelDesk-v2/pixeldesk/.env with:
  - VITE_API_URL=http://localhost:4000/api

## Available Scripts

- npm run dev: start local development server
- npm run build: create production build in dist/
- npm run preview: preview production build locally

Backend scripts (run inside backend/):

- npm run dev: start backend in watch mode
- npm run start: start backend once
- npm run db:create: create target database if missing
- npm run db:reset: clear users/tasks (clean empty database)
- npm run migrate: apply SQL migrations
- npm run seed: no-op by design (keeps DB empty)

## Build for Production

1. Run:
   - npm run build
2. Output is generated in dist/
3. Optional preview:
   - npm run preview

## Data and Persistence

- Tasks are stored in PostgreSQL and require login.
- Other modules still use browser localStorage.
- The app now starts with empty datasets (no dummy seed data).

## Keyboard Shortcuts

- Ctrl/Cmd + K: toggle command palette
- Ctrl/Cmd + /: toggle universal search
- Ctrl/Cmd + J: journal
- Ctrl/Cmd + T: tasks
- Ctrl/Cmd + F: focus
- Ctrl/Cmd + E: add event
- Ctrl/Cmd + G: goals
- Ctrl/Cmd + B: budget
- Ctrl/Cmd + R: weekly review

## Troubleshooting

- npm ENOENT package.json:
  - Run commands from this folder, not from C:/Users/Neha
- npm or node not recognized:
  - Reopen terminal after installing Node
  - Confirm with node -v and npm -v
- Port 5173 already in use:
  - Stop old dev server terminal (Ctrl + C), then rerun npm run dev
- Backend auth or tasks fail:
   - Ensure backend is running on port 4000
   - Ensure VITE_API_URL points to http://localhost:4000/api
   - Ensure migrations have been applied

## Git Quick Start

Initialize and push this project:

1. git init
2. git add .
3. git commit -m "Initial PixelDesk commit"
4. git branch -M main
5. git remote add origin <your-repo-url>
6. git push -u origin main

## Notes

- Backend is now enabled for auth + tasks.
- Seed script intentionally inserts no dummy records.
