# DevTrack – Project Overview

## Purpose

DevTrack is a personal project tracker for organizing software projects across their lifecycle, along with supporting documentation and reference URLs.

## Core Modules

1. **Dashboard** – High-level summary of projects and quick navigation.
2. **Active Projects** – Projects currently in development.
3. **Completed Projects** – Finished projects kept for reference.
4. **Upcoming Projects** – Planned projects scheduled for future work.
5. **Idea Vault** – Unrefined ideas, notes, and potential future builds.
6. **Project Documents and URLs** – Attached links, repos, and notes per project.

## Architecture Overview

- `frontend/` contains the React + TypeScript + Vite single-page application.
  - `pages/` holds route-level views.
  - `components/` holds reusable UI components.
  - `layouts/` holds shared page layouts.
  - `services/` holds API client functions.
  - `types/` holds shared TypeScript interfaces.
- `backend/` contains the Node.js + Express + TypeScript REST API.
  - `config/` holds environment and server configuration.
  - `controllers/` holds request handlers.
  - `models/` holds data models and schemas.
  - `routes/` holds API route definitions.
  - `middleware/` holds Express middleware.
