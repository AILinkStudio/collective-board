# CollectiveBoard — Testing Notes

This document describes the automated backend tests and manual end-to-end checks for CollectiveBoard.

Testing covers both the local development environment and the publicly deployed application.

## 1. Automated Backend Tests

The backend includes automated tests for API functionality and application behavior.

### Prerequisites

- Python 3.11
- Backend dependencies installed
- A test database configuration, where required

### Run the Tests

From the repository root:

#### Windows PowerShell

```powershell
cd backend

py -3.11 -m venv .venv
.\.venv\Scripts\Activate.ps1

pip install -r requirements-dev.txt

pytest
```

#### macOS and Linux

```bash
cd backend

python3 -m venv .venv
source .venv/bin/activate

pip install -r requirements-dev.txt

pytest
```

Ensure that the test database configuration is appropriate before running tests that require PostgreSQL.

The project also supports automated tests that use an in-memory SQLite database where configured.

For PostgreSQL-based testing, use a dedicated test database rather than the production database.

## 2. Manual End-to-End Testing

The following checklist covers the main user workflows.

### 2.1 Local Testing Prerequisites

For local end-to-end testing, ensure that:

- PostgreSQL is running through the repository's Docker Compose configuration.
- Database migrations have been applied.
- The FastAPI backend is running on port `8000`.
- The frontend is running through Vite.
- `VITE_API_BASE_URL` points to the local backend:

```text
VITE_API_BASE_URL=http://localhost:8000
```

The usual local application addresses are:

| Component | Address |
|---|---|
| Frontend | http://localhost:5173 |
| Backend API | http://127.0.0.1:8000 |
| Health check | http://127.0.0.1:8000/api/health |
| API documentation | http://127.0.0.1:8000/docs |

### 2.2 Manual Test Checklist

| # | Workflow | Expected Result |
|---|---|---|
| 1 | Open the board | Tasks load from `GET /api/tasks`, or an empty board is displayed. |
| 2 | Create task with title and assignee | The new card appears; `POST /api/tasks` returns HTTP 201. |
| 3 | Create task with a blank title | Form validation prevents submission. |
| 4 | Edit description, assignee, or status | The UI reflects the changes after `PATCH /api/tasks/{id}` succeeds. |
| 5 | Refresh the browser | Task data remains available through database persistence. |
| 6 | Delete a task | The card is removed after `DELETE /api/tasks/{id}` succeeds with HTTP 204. |
| 7 | Stop the backend and reload | The UI displays a clear network/API error instead of failing silently. |
| 8 | Submit an invalid assignee through the API | The backend returns HTTP 422. |

### 2.3 Deployed Application Testing

The public deployment uses:

| Component | Service | Address |
|---|---|---|
| Frontend | Cloudflare Pages | https://collective-board.pages.dev |
| Backend | Railway | https://collective-board-production.up.railway.app |
| Database | Neon | Managed PostgreSQL |

For deployed testing:

1. Open the public frontend.
2. Confirm that the task board loads.
3. Create a temporary task.
4. Change its description, assignee, or status.
5. Refresh the browser and verify that the changes remain.
6. Delete the temporary task.
7. Confirm that the task disappears from the board.

The deployed backend health endpoint can also be checked directly:

https://collective-board-production.up.railway.app/api/health

Expected response:

```json
{
  "status": "ok"
}
```

The deployed frontend must be able to communicate with the backend successfully. The backend's CORS configuration must include the Cloudflare Pages frontend origin.

**Important:** Do not use the production database for destructive or uncontrolled testing. Use temporary test tasks and remove them after testing. Do not expose database credentials or other production secrets.

## 3. Reporting Bugs

Document any discovered failures as GitHub Issues.

Each bug report should include:

- A clear and descriptive title.
- Steps to reproduce the problem.
- Expected behavior.
- Actual behavior.
- Relevant error messages or screenshots, where available.
- The environment in which the issue occurred (local or deployed).

Issues should be assigned to an appropriate team member and tracked through the GitHub Project Board.

## 4. Known Limitations (Trial Scope)

The application was developed as a collaborative trial project and is not intended to be a production-hardened task-management platform.

Current limitations include:

- No authentication or multi-user sessions.
- No user registration or permission management.
- No drag-and-drop task management; status changes are made through the available forms and controls.
- No real-time synchronization or notifications.
- No advanced administrative functionality.
- Deployment uses a straightforward Cloudflare Pages + Railway + Neon architecture.
- Production security hardening and advanced operational monitoring have not been implemented.

These limitations are intentional for the initial trial scope. Additional functionality can be considered in future development.

## 5. Testing Objective

The primary testing objective is to verify that the essential task-management workflow works reliably from the frontend through the backend to persistent database storage.

The core requirements are:

- Tasks can be created, viewed, updated, and deleted.
- Task information is validated appropriately.
- Task status and assignment changes work correctly.
- Data persists after refreshing the application.
- The frontend communicates successfully with the backend.
- Errors are handled clearly when the backend is unavailable or a request is invalid.

Testing should prioritize reliable core functionality over optional features.