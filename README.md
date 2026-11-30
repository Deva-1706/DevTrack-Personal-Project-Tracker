# DevTrack – Personal Project Tracker

DevTrack is a personal project tracker designed to help organize and monitor software projects from initial idea to completion.

## Planned Scope

- **Active Projects** – Track ongoing builds, progress, and current priorities.
- **Completed Projects** – Archive finished projects and outcomes.
- **Upcoming Projects** – Plan queued projects before starting work.
- **Idea Vault** – Capture and organize raw project ideas.
- **Project Documents & URLs** – Store related documentation links, repositories, and references.

## Tech Stack

- **Frontend:** React, TypeScript, Vite
- **Backend:** Node.js, Express, TypeScript
- **Database:** PostgreSQL (`pg`)

## Workspace Structure

```text
DevTrack/
├── frontend/   # React + TypeScript + Vite client
├── backend/    # Node.js + Express + TypeScript API
├── docs/       # Project documentation
├── .gitignore
└── README.md
```

## Getting Started

1. **Frontend**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

2. **Backend**
   ```bash
   cd backend
   cp .env.example .env
   npm install
   ```

   Create a PostgreSQL database (for example, `devtrack`), then configure `backend/.env`:
   ```env
   PORT=5000
   CLIENT_ORIGIN=http://localhost:5173
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=devtrack
   DB_USER=postgres
   DB_PASSWORD=your_postgres_password
   ```

   Initialize the PostgreSQL tables (also runs automatically on server startup) and start the backend:
   ```bash
   npm run db:init
   npm run dev
   ```

## Backend API Endpoints

- `GET /api/health` – Health check
- `GET /api/projects` – Get all projects (supports `?status=active|completed|upcoming`)
- `GET /api/projects/:id` – Get project by ID
- `POST /api/projects` – Create a project
- `PUT /api/projects/:id` – Update a project
- `DELETE /api/projects/:id` – Delete a project
- `PATCH /api/projects/:id/status` – Update project status
- `GET /api/ideas` – Get all ideas
- `POST /api/ideas` – Create an idea
- `DELETE /api/ideas/:id` – Delete an idea
