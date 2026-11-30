# DevTrack – Development and Execution Steps

This document records the complete development, configuration, execution, testing, and GitHub publishing process followed while building DevTrack.

## Step 1: Create the Project Workspace

Created the main project directory:

```powershell
mkdir DevTrack
cd DevTrack
```

Initialized the project with separate frontend, backend, and documentation directories.

```text
DevTrack/
├── frontend/
├── backend/
└── docs/
```

## Step 2: Set Up the Frontend

Created the React application using Vite with TypeScript.

Configured the frontend using:

- React 18
- TypeScript
- Vite

Installed the required frontend dependencies.

```powershell
cd frontend
npm install
```

Organized the frontend source code into:

- Components
- Layouts
- Pages
- Services
- Types

## Step 3: Set Up the Backend

Created the Node.js backend using Express and TypeScript.

Installed the required dependencies.

```powershell
cd backend
npm install
```

Configured the backend architecture with:

- Configuration
- Controllers
- Middleware
- Models
- Routes

Implemented REST API endpoints for project and idea management.

## Step 4: Install and Configure PostgreSQL

Installed PostgreSQL 19 on Windows.

Configured the PostgreSQL server with:

| Configuration | Value |
|---|---|
| Database system | PostgreSQL |
| Version | 19 |
| Host | 127.0.0.1 |
| Port | 5432 |
| Database name | devtrack |
| Database user | postgres |

Created the application database:

```sql
CREATE DATABASE devtrack;
```

Connected to PostgreSQL using PowerShell:

```powershell
& "C:\Program Files\PostgreSQL\19\bin\psql.exe" -U postgres -h 127.0.0.1 -p 5432 -d devtrack -W
```

Verified that the database connection was successful.

## Step 5: Configure the Database Schema

Created the database schema in:

```text
backend/src/config/schema.sql
```

Configured the following database tables:

1. Projects
2. Ideas

The Projects table stores project information, technologies, status, GitHub URL, live URL, documents, and timestamps.

The Ideas table stores idea titles, descriptions, tags, and creation timestamps.

## Step 6: Configure Backend Environment Variables

Created the backend environment configuration using `.env`.

Configuration:

```env
DB_HOST=127.0.0.1
DB_PORT=5432
DB_NAME=devtrack
DB_USER=postgres
DB_PASSWORD=YOUR_POSTGRES_PASSWORD
PORT=5000
```

The actual database password is stored locally and is never included in GitHub.

Created `.env.example` to provide a safe configuration template.

## Step 7: Initialize the Database

Executed the database initialization command from the backend directory:

```powershell
npm run db:init
```

Verified the database connection and table initialization.

Expected result:

```text
PostgreSQL tables verified/initialized.
Database initialization complete.
```

## Step 8: Start the Backend Server

Started the Express development server:

```powershell
npm run dev
```

Verified the following startup operations:

- Environment variables loaded.
- PostgreSQL connection established.
- Database tables initialized.
- Express server started.

Backend address:

```text
http://localhost:5000
```

## Step 9: Verify Backend API

Opened a separate PowerShell terminal.

Executed the health-check request:

```powershell
Invoke-RestMethod http://127.0.0.1:5000/api/health
```

Verified the response:

```text
status  : ok
service : DevTrack API
```

The backend health check was successful.

Also checked the project and idea endpoints:

```powershell
Invoke-RestMethod http://127.0.0.1:5000/api/projects

Invoke-RestMethod http://127.0.0.1:5000/api/ideas
```

## Step 10: Configure Frontend Environment

Created the frontend environment file:

```text
frontend/.env
```

Configured the backend API base URL:

```env
VITE_API_BASE_URL=http://127.0.0.1:5000/api
```

This configuration allows the frontend application to communicate with the Express backend.

The actual `.env` file remains local and is excluded from Git.

## Step 11: Connect Frontend and Backend

Configured API communication through:

```text
frontend/src/services/api.ts
```

Connected the frontend to the backend REST API.

Implemented API operations for:

- Fetching projects.
- Creating projects.
- Updating projects.
- Deleting projects.
- Updating project status.
- Fetching ideas.
- Creating ideas.
- Deleting ideas.

Configured CORS on the backend to allow frontend API requests.

## Step 12: Start the Frontend Application

Opened another terminal and navigated to the frontend directory:

```powershell
cd frontend
```

Installed dependencies:

```powershell
npm install
```

Started the Vite development server:

```powershell
npm run dev
```

Opened the frontend application using the local URL displayed by Vite, normally:

```text
http://localhost:5173
```

Both frontend and backend development servers were kept running in separate terminals.

## Step 13: Test Application Functionality

Performed application-level checks through the browser.

Tested the following features:

1. Dashboard loading.
2. Project listing.
3. Project creation.
4. Project updating.
5. Project status management.
6. Project deletion.
7. Idea Vault functionality.
8. Frontend and backend communication.
9. Data persistence after browser refresh.

## Step 14: Verify Production Builds

Verified the frontend TypeScript compilation:

```powershell
npx tsc --noEmit
```

Built the frontend:

```powershell
npm run build
```

Verified the backend TypeScript compilation:

```powershell
npx tsc --noEmit
```

Built the backend:

```powershell
npm run build
```

Both frontend and backend builds completed successfully.

## Step 15: Initialize Git

Navigated to the DevTrack root directory:

```powershell
cd "C:\Users\devan\D Hub\DevTrack"
```

Initialized Git:

```powershell
git init
```

Checked the repository status:

```powershell
git status
```

## Step 16: Configure Git Ignore Rules

Created and verified the `.gitignore` file.

Excluded:

- node_modules
- Build directories
- Environment files
- Local configuration files
- Debug logs

Verified that actual `.env` files were not staged for uploading.

## Step 17: Stage Project Files

Added the project files to Git:

```powershell
git add .
```

Reviewed the staged files:

```powershell
git status
```

Verified that no actual `.env` files were included.

## Step 18: Create the Initial Commit

Created the initial Git commit:

```powershell
git commit -m "Initial commit: DevTrack full-stack application"
```

Initial commit details:

| Detail | Result |
|---|---|
| Commit ID | 0db05f1 |
| Files committed | 40 |
| Insertions | 6,665 |
| Branch | master (renamed to main) |

## Step 19: Create and Connect the GitHub Repository

Created the GitHub repository:

**Repository:** DevTrack-Personal-Project-Tracker

**GitHub URL:**

https://github.com/Deva-1706/DevTrack-Personal-Project-Tracker

Connected the local repository:

```powershell
git remote add origin https://github.com/Deva-1706/DevTrack-Personal-Project-Tracker.git
```

Renamed the branch:

```powershell
git branch -M main
```

## Step 20: Push the Project to GitHub

Uploaded the initial project commit:

```powershell
git push -u origin main
```

Verified the successful push:

```text
[new branch] main -> main
branch 'main' set up to track 'origin/main'.
```

The DevTrack source code was successfully published to GitHub.

## Step 21: Future Documentation Updates

Whenever changes are made to the application or documentation, use the following Git workflow:

```powershell
git status
git add .
git commit -m "Describe your changes"
git push origin main
```

## Final Project Status

- [x] Frontend application created.
- [x] Backend application created.
- [x] PostgreSQL configured.
- [x] Database schema initialized.
- [x] REST API implemented.
- [x] Frontend and backend connected.
- [x] Backend health check successful.
- [x] Frontend and backend builds successful.
- [x] Git initialized.
- [x] Initial commit created.
- [x] GitHub repository connected.
- [x] Source code pushed to GitHub.

---

**Project:** DevTrack – Personal Project Tracker

**GitHub:** https://github.com/Deva-1706/DevTrack-Personal-Project-Tracker