# API Documentation — CollectiveBoard Backend

> **Project:** CollectiveBoard  
> **Last updated:** December 23, 2026  
> **Framework:** FastAPI  
> **API version:** 0.1.0  
> **Local Base URL:** `http://localhost:8000`  
> **Swagger UI:** `http://localhost:8000/docs`  
> **ReDoc:** `http://localhost:8000/redoc`

---

## 1. Overview and Architecture

CollectiveBoard provides a REST API for creating, viewing, updating, and deleting tasks on a collaborative Kanban board.

### Technology Stack

| Component | Technology |
|---|---|
| Backend framework | FastAPI |
| Data models and validation | SQLModel and Pydantic v2 |
| Database | PostgreSQL |
| Database driver | psycopg v3 |
| Migrations | Alembic |
| API documentation | Swagger UI and ReDoc |
| Date/time handling | Timezone-aware UTC datetimes |

### Application Architecture

The backend follows this request flow:

```text
Frontend (React + Vite)
        |
        | HTTP requests
        v
FastAPI Application
        |
        +---- Task Router
        |
        +---- Request Validation
        |
        +---- SQLModel
        |
        v
PostgreSQL Database
```

### Deployment Architecture

The deployed application uses:

| Component | Hosting |
|---|---|
| Frontend | Cloudflare Pages |
| Backend API | Railway |
| Database | Neon PostgreSQL |

Public application URLs:

- **Frontend:** https://collective-board.pages.dev
- **Backend API:** https://collective-board-production.up.railway.app
- **Health check:** https://collective-board-production.up.railway.app/api/health
- **Swagger UI:** https://collective-board-production.up.railway.app/docs

---

## 2. Configuration

### 2.1 Environment Variables

The backend reads configuration from environment variables and an optional `.env` file.

| Variable | Description | Default / Production |
|---|---|---|
| `DATABASE_URL` | PostgreSQL connection string | Local PostgreSQL default; Neon connection string in Railway |
| `CORS_ORIGINS` | Comma-separated permitted frontend origins | Local Vite origins; Cloudflare Pages origin in Railway |
| `SQL_ECHO` | Enables SQL query logging | `false` |

The default local database URL is:

```text
postgresql+psycopg://collective:collective@localhost:5432/collectiveboard
```

Local CORS defaults:

```text
http://localhost:5173,http://127.0.0.1:5173
```

Production configuration:

- `DATABASE_URL`: Neon PostgreSQL connection string.
- `CORS_ORIGINS`: `https://collective-board.pages.dev`
- `SQL_ECHO`: `false` unless intentionally changed.

**Security:** Never commit real database credentials, passwords, API keys, or production secrets to GitHub.

### 2.2 CORS

CORS origins are configured through `CORS_ORIGINS`.

The application parses the comma-separated value into a list of permitted origins.

The deployed backend must allow the deployed frontend origin:

```text
https://collective-board.pages.dev
```

---

## 3. Validation and Business Rules

### 3.1 Task Title

- Required when creating a task.
- Minimum length: 1 character.
- Maximum length: 200 characters.
- Leading and trailing whitespace is removed.
- A title containing only whitespace is rejected with HTTP 422.

### 3.2 Description

- Optional.
- Maximum length: 2,000 characters.
- Leading and trailing whitespace is removed.
- An empty or whitespace-only description is converted to `null`.
- On PATCH, sending `"description": null` clears its value.

### 3.3 Assignee

The API accepts exactly five assignee values:

- `"Usman"`
- `"Minh"`
- `"Bangkit"`
- `"Faid"`
- `"Pratik"`

### 3.4 Task Status

The API accepts exactly four statuses:

- `"Todo"`
- `"In Progress"`
- `"In Review"`
- `"Done"`

New tasks default to `"Todo"` when no status is provided.

### 3.5 Unknown Fields

Request schemas use `extra = "forbid"`.

Unknown fields and read-only fields such as `id`, `created_at`, and `updated_at` are rejected with HTTP 422 when included in request bodies.

### 3.6 PATCH Null Handling

The following fields cannot explicitly be set to `null`:

- `title`
- `assignee`
- `status`

The `description` field accepts `null` to clear its value.

### 3.7 Timestamps

- Timestamps are timezone-aware UTC datetimes.
- They are returned in ISO 8601 format.
- On creation, `created_at` and `updated_at` are initialized to the same timestamp.
- On a successful non-empty PATCH, `updated_at` is refreshed.
- An empty PATCH does not change `updated_at`.

### 3.8 Database Storage

- Task IDs use UUIDs.
- Assignee and status values are stored using VARCHAR columns with database constraints rather than native PostgreSQL ENUM types.
- Task records are persisted in PostgreSQL.

---

## 4. API Endpoints

All task endpoints use the `/api/tasks` prefix.

### 4.1 Health Check

Checks application database connectivity by executing `SELECT 1`.

| Property | Value |
|---|---|
| Method | `GET` |
| Path | `/api/health` |
| Authentication | None |
| Success response | HTTP 200 |

**Example request:**

```bash
curl -X GET "http://localhost:8000/api/health"
```

**Successful response:**

```json
{
  "status": "ok"
}
```

A database connectivity failure prevents the health check from returning its normal successful response.

### 4.2 List Tasks

Returns tasks ordered by creation date, oldest first. Tasks with the same creation timestamp are ordered by ID.

| Property | Value |
|---|---|
| Method | `GET` |
| Path | `/api/tasks` |
| Success response | HTTP 200 |

**Optional query parameters:**

| Parameter | Type | Description |
|---|---|---|
| `status` | string | Filter by task status |
| `assignee` | string | Filter by assignee |

**Example request:**

```bash
curl -X GET "http://localhost:8000/api/tasks?status=In%20Progress&assignee=Minh"
```

**Successful response:**

```json
[
  {
    "id": "e43b27b3-8b77-49f3-8f08-011270bca574",
    "title": "Configure project environment",
    "description": "Complete the backend configuration",
    "assignee": "Minh",
    "status": "In Progress",
    "created_at": "2026-12-21T08:00:00Z",
    "updated_at": "2026-12-21T08:15:00Z"
  }
]
```

An empty array is returned when no tasks match the filters.

Invalid status or assignee values result in HTTP 422.

**Example invalid status response:**

```json
{
  "detail": [
    {
      "type": "enum",
      "loc": ["query", "status"],
      "msg": "Input should be 'Todo', 'In Progress', 'In Review' or 'Done'",
      "input": "Blocked"
    }
  ]
}
```

### 4.3 Create Task

Creates a new task.

| Property | Value |
|---|---|
| Method | `POST` |
| Path | `/api/tasks` |
| Content-Type | `application/json` |
| Success response | HTTP 201 |

**Request body:**

| Field | Type | Required | Default | Description |
|---|---|---|---|---|
| `title` | string | Yes | — | Task title, 1–200 characters |
| `description` | string or null | No | `null` | Optional description, maximum 2,000 characters |
| `assignee` | string | Yes | — | One of the five permitted assignees |
| `status` | string | No | `"Todo"` | One of the four permitted statuses |

**Example request:**

```bash
curl -X POST "http://localhost:8000/api/tasks" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Write backend tests",
    "description": "Test the task API endpoints",
    "assignee": "Bangkit",
    "status": "Todo"
  }'
```

**Successful response (201 Created):**

```json
{
  "id": "7f8b965e-2b10-4f5c-89a1-638706d860d5",
  "title": "Write backend tests",
  "description": "Test the task API endpoints",
  "assignee": "Bangkit",
  "status": "Todo",
  "created_at": "2026-12-21T08:30:00Z",
  "updated_at": "2026-12-21T08:30:00Z"
}
```

**Possible errors:**

- **422 Unprocessable Entity:** Missing required fields, invalid enum values, blank title, excessive field length, or unknown request fields.

### 4.4 Update Task (PATCH)

Partially updates an existing task. Only supplied fields are changed.

| Property | Value |
|---|---|
| Method | `PATCH` |
| Path | `/api/tasks/{task_id}` |
| Content-Type | `application/json` |
| Success response | HTTP 200 |

**Path parameter:**

| Parameter | Type | Description |
|---|---|---|
| `task_id` | UUID | ID of the task to update |

**Request body:**

| Field | Type | Description |
|---|---|---|
| `title` | string | Optional title, 1–200 characters; cannot be null |
| `description` | string or null | Optional description; null clears it |
| `assignee` | string | Optional permitted assignee; cannot be null |
| `status` | string | Optional permitted status; cannot be null |

**Example request:**

```bash
curl -X PATCH "http://localhost:8000/api/tasks/7f8b965e-2b10-4f5c-89a1-638706d860d5" \
  -H "Content-Type: application/json" \
  -d '{"status": "Done"}'
```

**Successful response (200 OK):**

```json
{
  "id": "7f8b965e-2b10-4f5c-89a1-638706d860d5",
  "title": "Write backend tests",
  "description": "Test the task API endpoints",
  "assignee": "Bangkit",
  "status": "Done",
  "created_at": "2026-12-21T08:30:00Z",
  "updated_at": "2026-12-21T08:45:12Z"
}
```

**Possible errors:**

- **404 Not Found:** The task ID does not exist.
- **422 Unprocessable Entity:** Invalid UUID, invalid field values, null values for required fields, or unknown fields.

**Example 404 response:**

```json
{
  "detail": "Task 7f8b965e-2b10-4f5c-89a1-638706d860d5 not found"
}
```

### 4.5 Delete Task

Permanently deletes a task.

| Property | Value |
|---|---|
| Method | `DELETE` |
| Path | `/api/tasks/{task_id}` |
| Success response | HTTP 204 |

**Example request:**

```bash
curl -X DELETE "http://localhost:8000/api/tasks/7f8b965e-2b10-4f5c-89a1-638706d860d5"
```

**Successful response:**

- HTTP status: `204 No Content`
- Response body: Empty.

**Possible errors:**

- **404 Not Found:** Task does not exist.
- **422 Unprocessable Entity:** Malformed UUID.

---

## 5. Response Data Model

A successful task response contains:

| Field | Type | Description |
|---|---|---|
| `id` | UUID string | Unique task identifier |
| `title` | string | Task title |
| `description` | string or null | Optional task description |
| `assignee` | string | Assigned team member |
| `status` | string | Current task status |
| `created_at` | datetime | Creation timestamp in UTC |
| `updated_at` | datetime | Last successful non-empty update timestamp in UTC |

**Example:**

```json
{
  "id": "e43b27b3-8b77-49f3-8f08-011270bca574",
  "title": "Review API documentation",
  "description": null,
  "assignee": "Usman",
  "status": "In Review",
  "created_at": "2026-12-21T08:00:00Z",
  "updated_at": "2026-12-21T09:00:00Z"
}
```

---

## 6. HTTP Status Codes

| Status Code | Meaning | Typical Scenario |
|---|---|---|
| 200 | OK | Successful GET or PATCH |
| 201 | Created | Successful task creation |
| 204 | No Content | Successful task deletion |
| 404 | Not Found | Requested task does not exist |
| 422 | Unprocessable Entity | Invalid input or validation failure |
| 500 | Internal Server Error | Unexpected server-side failure |

---

## 7. Local Development Setup

### 7.1 Prerequisites

- Python 3.11
- Docker Desktop with Docker Compose
- Git
- Backend dependencies installed

### 7.2 Start PostgreSQL

Run this command from the repository root:

```powershell
docker compose -f backend/docker-compose.yml up -d db
```

### 7.3 Set Up the Python Environment

From the repository root:

```powershell
cd backend

py -3.11 -m venv .venv

.\.venv\Scripts\Activate.ps1

pip install -r requirements-dev.txt
```

If PowerShell blocks script activation, use the following alternative:

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements-dev.txt
```

You can also run commands through the virtual environment's Python executable without activating it.

### 7.4 Configure Environment Variables

The application uses the default local PostgreSQL URL if no `DATABASE_URL` is supplied.

An optional local `.env` file can contain:

```env
DATABASE_URL=postgresql+psycopg://collective:collective@localhost:5432/collectiveboard
CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
SQL_ECHO=false
```

Use the actual local database credentials configured by the repository's Docker Compose setup.

### 7.5 Apply Database Migrations

From the `backend` directory:

```powershell
alembic upgrade head
```

### 7.6 Start the Backend

```powershell
uvicorn app.main:app --reload --port 8000
```

The API will be available at:

- **Base URL:** http://localhost:8000
- **Health check:** http://localhost:8000/api/health
- **Swagger UI:** http://localhost:8000/docs
- **ReDoc:** http://localhost:8000/redoc

### 7.7 Run Automated Tests

From the `backend` directory, with the virtual environment active:

```powershell
pytest -q
```

For test database configuration and manual testing instructions, see the repository's `TESTING.md`.

---

## 8. Production Deployment

CollectiveBoard is deployed using Cloudflare Pages, Railway, and Neon.

### 8.1 Frontend — Cloudflare Pages

- **Project:** `collective-board`
- **Repository:** `AILinkStudio/collective-board`
- **Root directory:** `frontend`
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Environment variable:**

```text
VITE_API_BASE_URL=https://collective-board-production.up.railway.app
```

**Public URL:**

https://collective-board.pages.dev

### 8.2 Backend — Railway

- **Service:** `collective-board`
- **Repository:** `AILinkStudio/collective-board`
- **Root directory:** `/backend`

**Start command:**

```bash
alembic upgrade head && uvicorn main:app --host 0.0.0.0 --port $PORT
```

This command assumes the Railway environment exposes the application as `main:app` from its configured root directory. If the deployed entry point is `app/main.py` without a root-level `main.py` wrapper, use `uvicorn app.main:app` instead.

**Required environment variables:**

```text
DATABASE_URL=<Neon PostgreSQL connection string>
CORS_ORIGINS=https://collective-board.pages.dev
```

The database URL must remain private and must not be committed to the repository.

**Public backend URL:**

https://collective-board-production.up.railway.app

### 8.3 Database — Neon

The deployed backend uses a managed PostgreSQL database hosted by Neon.

The connection string is provided to Railway through the `DATABASE_URL` environment variable.

Database migrations are applied during the Railway service startup command.

### 8.4 Verify the Deployment

Open the following health endpoint:

https://collective-board-production.up.railway.app/api/health

**Expected response:**

```json
{
  "status": "ok"
}
```

The frontend should also be tested by creating, updating, refreshing, and deleting a temporary task.

---

## 9. API Design Notes and Limitations

- The API currently has no authentication or user registration.
- There is no role-based authorization.
- Task listing supports status and assignee filters but does not currently provide pagination.
- There is no real-time synchronization or notification system.
- Tasks are permanently deleted through the DELETE endpoint.
- The API is designed for the initial CollectiveBoard collaborative trial scope.

Future improvements can include authentication, authorization, pagination, audit history, and real-time updates.

---

## 10. Related Documentation

| File | Purpose |
|---|---|
| `README.md` | Main project overview, architecture, and deployment |
| `TESTING.md` | Automated and manual testing instructions |
| `backend/README.md` | Backend development and setup guide |
| `backend/API_DOCS.md` | API endpoints, validation, and deployment details |
| `frontend/README.md` | Frontend development and setup guide |
