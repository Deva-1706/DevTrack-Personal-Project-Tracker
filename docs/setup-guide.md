# DevTrack – Step-by-Step Setup Guide

## 1. Project Overview

DevTrack is a full-stack personal project management application designed to organize and track projects in one workspace.

### Key Features
- Dashboard with project statistics.
- Active, completed, and upcoming project management.
- Create, update, and delete projects.
- Idea Vault to save project ideas.
- Store technologies, GitHub links, and live demo URLs.
- Organize project documentation and references.
- PostgreSQL database integration.

## 2. Technology Stack

| Component | Technology |
|---|---|
| Frontend | React 18 |
| Language | TypeScript |
| Build Tool | Vite |
| Backend | Node.js |
| Backend Framework | Express.js |
| Database | PostgreSQL 19 |
| API | REST API |
| Version Control | Git & GitHub |

## 3. Prerequisites

Install the following software before starting:

1. Node.js and npm
2. PostgreSQL
3. Visual Studio Code
4. Git

Verify the installations:

```powershell
node --version
npm --version
git --version
```

## 4. Clone the Repository

Open PowerShell and execute:

```powershell
git clone https://github.com/Deva-1706/DevTrack-Personal-Project-Tracker.git
```

Navigate into the project:

```powershell
cd DevTrack-Personal-Project-Tracker
```

Open the project in VS Code:

```powershell
code .
```

## 5. Project Structure

```text
DevTrack/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.ts
│   │   │   ├── initDb.ts
│   │   │   └── schema.sql
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── server.ts
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   └── types/
│   ├── .env.example
│   └── package.json
│
├── docs/
│   ├── project-overview.md
│   └── setup-guide.md
│
├── .gitignore
└── README.md
```

## 6. Database Configuration

Make sure PostgreSQL is installed and running.

Create a database named:

```sql
CREATE DATABASE devtrack;
```

The application uses PostgreSQL for storing project and idea information.

## 7. Backend Setup

Open a terminal in the project root.

Navigate to the backend:

```powershell
cd backend
```

Install dependencies:

```powershell
npm install
```

Create the backend environment file:

```powershell
Copy-Item .env.example .env
```

Open `backend/.env` and configure your database credentials:

```env
DB_HOST=127.0.0.1
DB_PORT=5432
DB_NAME=devtrack
DB_USER=postgres
DB_PASSWORD=YOUR_POSTGRES_PASSWORD
PORT=5000
```

Replace the database password with your own local PostgreSQL password.

Initialize the database tables:

```powershell
npm run db:init
```

Start the backend development server:

```powershell
npm run dev
```

Backend API:

```text
http://localhost:5000
```

Health-check endpoint:

```text
http://localhost:5000/api/health
```

Expected response:

```json
{
  "status": "ok",
  "service": "DevTrack API"
}
```

## 8. Frontend Setup

Open a second terminal.

Navigate to the frontend:

```powershell
cd frontend
```

Install dependencies:

```powershell
npm install
```

Create the frontend environment file:

```powershell
Copy-Item .env.example .env
```

Configure `frontend/.env`:

```env
VITE_API_BASE_URL=http://127.0.0.1:5000/api
```

Start the frontend development server:

```powershell
npm run dev
```

Open the Vite URL displayed in your terminal. It is usually:

```text
http://localhost:5173
```

## 9. Frontend and Backend Integration

DevTrack uses REST API communication between the frontend and backend.

The frontend API service is located at:

```text
frontend/src/services/api.ts
```

The backend exposes these API routes:

### Projects API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/projects` | Get all projects |
| GET | `/api/projects/:id` | Get a project |
| POST | `/api/projects` | Create a project |
| PUT | `/api/projects/:id` | Update a project |
| DELETE | `/api/projects/:id` | Delete a project |
| PATCH | `/api/projects/:id/status` | Update project status |

### Ideas API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/ideas` | Get all ideas |
| POST | `/api/ideas` | Create an idea |
| DELETE | `/api/ideas/:id` | Delete an idea |

## 10. Running the Complete Application

You need two separate terminals.

**Terminal 1 – Backend**

```powershell
cd backend
npm run dev
```

**Terminal 2 – Frontend**

```powershell
cd frontend
npm run dev
```

Keep both terminals running while using the application.

## 11. Application Testing

After launching the application, verify the following features:

- [ ] Dashboard loads correctly.
- [ ] Project statistics are displayed.
- [ ] Create a new project.
- [ ] Update project details.
- [ ] Change project status.
- [ ] Delete a project.
- [ ] Add an idea to Idea Vault.
- [ ] Delete an idea.
- [ ] Refresh the browser and verify data persistence.
- [ ] Confirm frontend and backend API communication.

## 12. Production Build

Build the frontend:

```powershell
cd frontend
npm run build
```

Build the backend:

```powershell
cd backend
npm run build
```

## 13. GitHub Workflow

Check project changes:

```powershell
git status
```

Stage changes:

```powershell
git add .
```

Commit changes:

```powershell
git commit -m "Add step-by-step setup documentation"
```

Push changes to GitHub:

```powershell
git push origin main
```

## 14. Security Notes

- Never upload actual `.env` files.
- Never expose database passwords.
- Keep environment variables in local environment files.
- Use `.env.example` to share configuration templates.
- Keep `node_modules` and build output out of Git.

## 15. Repository

**GitHub:** https://github.com/Deva-1706/DevTrack-Personal-Project-Tracker

---

**DevTrack – One Workspace for Every Project.**