# CollectiveBoard — Frontend

**Project:** CollectiveBoard  
**Last updated:** December 23, 2026

## 1. Overview

CollectiveBoard is a task management application developed by AILinkStudio during the Remote Tech Collective collaboration trial.

The frontend provides a Kanban-style task board where team members can create, view, update, filter, and delete tasks.

It communicates with the CollectiveBoard REST API, built with FastAPI and backed by PostgreSQL.

## 2. Technology Stack

- React 19
- TypeScript 6
- Vite 8
- Tailwind CSS 4
- ESLint 10

## 3. Requirements

Install the following before running the frontend locally:

- Node.js
- npm
- Git

## 4. Local Development

### Step 1: Open the frontend directory

From the repository root:

```powershell
cd frontend
```

### Step 2: Install dependencies

```powershell
npm.cmd install
```

### Step 3: Configure the backend API URL

The frontend reads its backend API URL from the environment variable:

```text
VITE_API_BASE_URL
```

If this variable is not configured, the frontend automatically uses:

```text
http://127.0.0.1:8000
```

This default works for local development when the backend is running on port 8000.

To configure a different backend URL, create a `.env` file inside the `frontend` directory:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

For production, configure `VITE_API_BASE_URL` in the Cloudflare Pages project settings.

### Step 4: Start the development server

```powershell
npm.cmd run dev
```

Vite displays the local development URL in the terminal. Open that URL in your browser.

Make sure the backend is running and accessible.

## 5. Available Commands

Run these commands from the `frontend` directory.

| Command | Purpose |
|---|---|
| `npm.cmd run dev` | Start the development server |
| `npm.cmd run build` | Run TypeScript checks and create a production build |
| `npm.cmd run lint` | Run ESLint |
| `npm.cmd run preview` | Preview the production build locally |

The production build is generated in:

```text
frontend/dist/
```

## 6. API Integration

The API request logic is located in:

```text
src/features/tasks/api.ts
```

The frontend communicates with these endpoints:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/tasks` | Retrieve tasks |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/{task_id}` | Update a task |
| DELETE | `/api/tasks/{task_id}` | Delete a task |

The frontend handles API errors and displays relevant error messages to the user.

For complete endpoint specifications and validation rules, see [Backend API Documentation](../backend/API_DOCS.md).

## 7. Production Deployment

The frontend is deployed using **Cloudflare Pages**.

### Deployment configuration

| Setting | Value |
|---|---|
| Project | `collective-board` |
| Production URL | https://collective-board.pages.dev |
| Root directory | `frontend` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variable | `VITE_API_BASE_URL` |

### Production environment variable

Configure the following variable in the Cloudflare Pages project settings:

```env
VITE_API_BASE_URL=https://collective-board-production.up.railway.app
```

The backend is deployed separately on Railway and connects to the PostgreSQL database hosted on Neon.

### Deployment architecture

```text
User's Browser
      |
      v
Cloudflare Pages
(React Frontend)
      |
      | HTTPS API Requests
      v
Railway
(FastAPI Backend)
      |
      v
Neon
(PostgreSQL Database)
```

### Deployment URLs

**Live application:**  
https://collective-board.pages.dev

**Backend API:**  
https://collective-board-production.up.railway.app

**Backend health check:**  
https://collective-board-production.up.railway.app/api/health

## 8. Important Notes

- The frontend and backend are deployed independently.
- The frontend requires a reachable backend API.
- `VITE_API_BASE_URL` must point to the correct backend before building for production.
- Vite environment variables are incorporated into the frontend build. Do not put secrets or private credentials in frontend environment variables.
- Changes to production environment variables require a new frontend deployment.

## 9. Related Documentation

- [Main Project README](../README.md)
- [Testing Guide](../TESTING.md)
- [Backend README](../backend/README.md)
- [Backend API Documentation](../backend/API_DOCS.md)
