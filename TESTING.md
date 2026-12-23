# CollectiveBoard — Testing Documentation

This document describes the automated backend tests, manual end-to-end testing procedures, and deployment verification checks for CollectiveBoard.

Testing focuses on ensuring that the frontend, backend API, and PostgreSQL database work together correctly in both local development and the publicly deployed application.

## 1. Automated Backend Tests

The backend includes automated tests covering API functionality, request validation, and application behavior.

### Prerequisites

- Python 3.11
- Backend dependencies installed
- Appropriate test database configuration, where required

### Running the Tests

From the repository root, navigate to the backend directory.

**Windows PowerShell**

```powershell
cd backend

py -3.11 -m venv .venv
.\.venv\Scripts\Activate.ps1

pip install -r requirements-dev.txt

pytest
```

**macOS and Linux**

```bash
cd backend

python3 -m venv .venv
source .venv/bin/activate

pip install -r requirements-dev.txt

pytest
```

### Test Database Configuration

Ensure that the test database configuration is appropriate before running tests that require PostgreSQL.

The project also supports automated tests using an in-memory SQLite database where configured.

For PostgreSQL-based testing:

- Use a dedicated test database.
- Apply the required database configuration.
- Never run destructive tests against the production database.
- Keep database credentials out of source control.

## 2. Manual End-to-End Testing

Manual testing verifies the application's essential workflows across the frontend, backend, and database.

### 2.1 Local Testing Prerequisites

Before starting local end-to-end testing, ensure that:

- PostgreSQL is running through the repository's Docker Compose configuration.
- Database migrations have been applied.
- The FastAPI backend is running on port `8000`.
- The frontend is running through Vite.
- `VITE_API_BASE_URL` points to the local backend.

Expected frontend environment configuration:

```text
VITE_API_BASE_URL=http://localhost:8000
```

The usual local application addresses are:

| Component | Address |
|---|---|
| Frontend | http://localhost:5173 |
| Backend API | http://127.0.0.1:8000 |
| Health check | http://127.0.0.1:8000/api/health |
| Interactive API documentation | http://127.0.0.1:8000/docs |

### 2.2 Manual Test Checklist

The following checklist covers the main application workflows.

| # | Workflow | Expected Result |
|---|---|---|
| 1 | Open the task board | Tasks load through `GET /api/tasks`, or an empty board is displayed. |
| 2 | Create a task with a valid title and assignee | The new task appears on the board; `POST /api/tasks` returns HTTP 201. |
| 3 | Create a task with a blank title | Form validation prevents submission. |
| 4 | Edit a task description, assignee, or status | Changes appear in the UI after `PATCH /api/tasks/{id}` succeeds. |
| 5 | Refresh the browser | Previously saved task information remains available. |
| 6 | Delete a task | The task card is removed after `DELETE /api/tasks/{id}` succeeds with HTTP 204. |
| 7 | Stop the backend and reload the application | The frontend displays an appropriate network or API error instead of failing silently. |
| 8 | Submit an invalid assignee through the API | The backend returns HTTP 422. |

## 3. Deployed Application Verification

CollectiveBoard is publicly deployed using Cloudflare Pages, Railway, and Neon PostgreSQL.

### 3.1 Deployment Information

| Component | Service | Address |
|---|---|---|
| Frontend | Cloudflare Pages | https://collective-board.pages.dev |
| Backend | Railway | https://collective-board-production.up.railway.app |
| Database | Neon | Managed PostgreSQL |

### 3.2 Live Application Testing

The deployed application should be checked using the following workflow:

1. Open the public frontend.
2. Confirm that the task board loads successfully.
3. Create a temporary task.
4. Update its description, assignee, or status.
5. Refresh the browser and verify that the changes remain available.
6. Delete the temporary task.
7. Confirm that the task disappears from the board.

These checks verify that the deployed frontend communicates with the backend and that task changes are persisted in the database.

### 3.3 Backend Health Check

The deployed backend health endpoint is available at:

https://collective-board-production.up.railway.app/api/health

Expected response:

```json
{
  "status": "ok"
}
```

A successful health response confirms that the backend health endpoint is responding.

The frontend must also be able to communicate with the backend successfully. The backend's CORS configuration must include the Cloudflare Pages frontend origin.

### 3.4 Deployment Testing Notes

- Use temporary test tasks when checking the live application.
- Remove temporary tasks after testing.
- Avoid destructive or uncontrolled testing against the production database.
- Never expose database credentials or production secrets.
- Verify the frontend API URL and backend CORS configuration if communication fails.

## 4. Bug Reporting and Issue Tracking

Any discovered failures should be documented as GitHub Issues.

A useful bug report should include:

- **Title:** A clear description of the problem.
- **Steps to reproduce:** The actions required to reproduce the issue.
- **Expected behavior:** What should happen.
- **Actual behavior:** What happened instead.
- **Evidence:** Relevant error messages or screenshots, where available.
- **Environment:** Whether the issue occurred locally or in the deployed application.

Issues should be assigned to an appropriate team member and tracked through the GitHub Project Board.

This helps maintain visibility of defects and makes it easier for the team to investigate and resolve them collaboratively.

## 5. Known Limitations

CollectiveBoard was designed as a lightweight task-management application with a deliberately limited initial scope.

The current implementation does not include:

- User authentication or multi-user sessions.
- User registration or individual account management.
- Role-based permissions or advanced access control.
- Drag-and-drop task management.
- Real-time task synchronization.
- Chat or notification systems.
- Advanced administrative functionality.
- Production security hardening and advanced operational monitoring.

Task assignments use a predefined list of team members rather than authenticated user accounts.

These limitations reflect the scope of the current implementation and should be considered when evaluating the application's suitability for other use cases.

## 6. Testing Objectives

The primary testing objective is to verify that the essential task-management workflow operates correctly from the frontend through the backend to persistent database storage.

The main requirements are:

- Tasks can be created, viewed, updated, and deleted.
- Task information is validated appropriately.
- Task status and assignment changes work correctly.
- Task data persists after refreshing the application.
- The frontend communicates successfully with the backend.
- Invalid requests return appropriate API responses.
- Application errors are handled clearly when the backend is unavailable.

Testing prioritizes the reliability of the core functionality and the successful integration of all application components.

---

**CollectiveBoard — Developed by AILinkStudio.**
