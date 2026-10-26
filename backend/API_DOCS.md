# API Documentation – CollectiveBoard Backend
> Author: minh code  
> Last updated: 2026-10-25  
> Local Base URL: `http://localhost:8000`  
> Swagger UI: `http://localhost:8000/docs`

---

## 1. Overview & Architecture

<!-- minh code: Quick architectural rundown so anyone on the team can jump in immediately -->
- **Framework**: FastAPI (Python 3.11+)
- **ORM / Schema**: SQLModel + Pydantic v2
- **Database**: PostgreSQL 16 (via Docker Compose), driver: `psycopg` (v3)
- **Migrations**: Alembic
- **Date/Time format**: UTC ISO-8601 (`YYYY-MM-DDTHH:mm:ssZ`)
- **CORS**: Defaults to local Vite frontend (`http://localhost:5173`, `http://127.0.0.1:5173`). Configurable via `CORS_ORIGINS` environment variable.

---

## 2. Validation & Business Rules

<!-- minh code: Pay attention to these validation guards; backend enforces extra="forbid" -->
1. **Title**:
   - Required on creation, 1–200 characters.
   - Whitespace is stripped automatically. All-whitespace inputs fail with `422`.
2. **Description**:
   - Optional, max 2000 characters.
   - Blank strings convert to `null` in DB.
   - On `PATCH`, sending `"description": null` clears the description.
3. **Assignee** (Strict Enum - 5 members):
   - Allowed values: `"Usman"`, `"Minh"`, `"Bangkit"`, `"Faid"`, `"Pratik"`.
4. **Status** (Strict Enum - 4 states):
   - Allowed values: `"Todo"`, `"In Progress"`, `"In Review"`, `"Done"`.
   - Defaults to `"Todo"` on task creation.
5. **No unknown / injected payload fields**:
   - Configured with `extra = "forbid"`. Any extra or read-only fields (`id`, `created_at`, `updated_at`, etc.) sent in request body trigger `422 Unprocessable Entity`.
6. **Required fields cannot be set to null on PATCH**:
   - Sending `{"title": null}`, `{"assignee": null}`, or `{"status": null}` in a PATCH request will be rejected with `422`.

---

## 3. Endpoints

### 3.1. Health Check

Checks service liveness and verifies PostgreSQL connectivity (`SELECT 1`).

- **Method**: `GET`
- **Path**: `/api/health`
- **Auth**: None

#### Successful Response (200 OK)
```json
// minh code: DB is healthy; drops or connection errors will throw 500
{
  "status": "ok"
}
```

---

### 3.2. List Tasks

Returns all tasks ordered by creation date oldest first (`created_at ASC, id ASC`).

- **Method**: `GET`
- **Path**: `/api/tasks`
- **Query Parameters**:
  - `status` *(string, optional)*: Filter by status (`Todo`, `In Progress`, `In Review`, `Done`).
  - `assignee` *(string, optional)*: Filter by assignee (`Usman`, `Minh`, `Bangkit`, `Faid`, `Pratik`).

#### Example Request
```bash
# minh code: Query all In Progress tasks assigned to Minh
curl -X GET "http://localhost:8000/api/tasks?status=In%20Progress&assignee=Minh"
```

#### Successful Response (200 OK)
```json
[
  {
    "id": "e43b27b3-8b77-49f3-8f08-011270bca574",
    "title": "Configure Keycloak SSO",
    "description": "Setup authentication flow with Collective realm",
    "assignee": "Minh",
    "status": "In Progress",
    "created_at": "2026-10-25T08:00:00Z",
    "updated_at": "2026-10-25T08:15:00Z"
  }
]
```

#### Error Response (422 Unprocessable Entity)
When an invalid enum value is passed (e.g. `?status=Blocked`):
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

---

### 3.3. Create Task

Creates a new task on the board. On creation, `created_at` and `updated_at` are populated with the exact same UTC timestamp.

- **Method**: `POST`
- **Path**: `/api/tasks`
- **Headers**: `Content-Type: application/json`

#### Request Body
| Field | Type | Required | Default | Notes |
| :--- | :--- | :---: | :---: | :--- |
| `title` | string | Yes | - | 1–200 characters, non-blank |
| `description` | string / null | No | `null` | Max 2000 characters |
| `assignee` | string | Yes | - | Must match one of 5 assignees |
| `status` | string | No | `"Todo"` | Must match one of 4 statuses |

#### Example Request
```bash
# minh code: Basic task creation, title and assignee are required
curl -X POST "http://localhost:8000/api/tasks" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Write unit tests for router tasks",
    "description": "Ensure full coverage for 404 and 422 scenarios",
    "assignee": "Bangkit",
    "status": "Todo"
  }'
```

#### Successful Response (201 Created)
```json
{
  "id": "7f8b965e-2b10-4f5c-89a1-638706d860d5",
  "title": "Write unit tests for router tasks",
  "description": "Ensure full coverage for 404 and 422 scenarios",
  "assignee": "Bangkit",
  "status": "Todo",
  "created_at": "2026-10-25T08:30:00Z",
  "updated_at": "2026-10-25T08:30:00Z"
}
```

#### Error Response (422 Unprocessable Entity)
Missing required fields, blank string title, or disallowed extra attributes:
```json
{
  "detail": [
    {
      "type": "missing",
      "loc": ["body", "title"],
      "msg": "Field required"
    }
  ]
}
```

---

### 3.4. Update Task (PATCH)

Partially updates an existing task. Only provided fields are updated; omitted fields retain their existing values. `updated_at` is automatically updated to the current UTC timestamp.

- **Method**: `PATCH`
- **Path**: `/api/tasks/{task_id}`
- **Path Parameters**: `task_id` (Valid UUID string)
- **Headers**: `Content-Type: application/json`

#### Request Body (All fields optional)
| Field | Type | Notes |
| :--- | :--- | :--- |
| `title` | string | 1–200 characters, cannot be `null` |
| `description` | string / null | Pass `null` to clear the description |
| `assignee` | string | Allowed enum value, cannot be `null` |
| `status` | string | Allowed enum value, cannot be `null` |

#### Example Request
```bash
# minh code: Moving a card to Done column
curl -X PATCH "http://localhost:8000/api/tasks/7f8b965e-2b10-4f5c-89a1-638706d860d5" \
  -H "Content-Type: application/json" \
  -d '{"status": "Done"}'
```

#### Successful Response (200 OK)
```json
{
  "id": "7f8b965e-2b10-4f5c-89a1-638706d860d5",
  "title": "Write unit tests for router tasks",
  "description": "Ensure full coverage for 404 and 422 scenarios",
  "assignee": "Bangkit",
  "status": "Done",
  "created_at": "2026-10-25T08:30:00Z",
  "updated_at": "2026-10-25T08:45:12Z"
}
```

#### Error Responses
- **404 Not Found**: Task ID does not exist.
  ```json
  {
    "detail": "Task 7f8b965e-2b10-4f5c-89a1-638706d860d5 not found"
  }
  ```
- **422 Unprocessable Entity**: Invalid UUID format, disallowed extra keys, or attempting to set `title`, `assignee`, or `status` to `null`.

---

### 3.5. Delete Task

Permanently deletes a task from the database.

- **Method**: `DELETE`
- **Path**: `/api/tasks/{task_id}`
- **Path Parameters**: `task_id` (Valid UUID string)

#### Example Request
```bash
# minh code: Remove task by UUID
curl -X DELETE "http://localhost:8000/api/tasks/7f8b965e-2b10-4f5c-89a1-638706d860d5"
```

#### Successful Response (204 No Content)
- Status: `204`
- Body: None (empty response)

#### Error Responses
- **404 Not Found**: Task was already deleted or never existed.
  ```json
  {
    "detail": "Task 7f8b965e-2b10-4f5c-89a1-638706d860d5 not found"
  }
  ```
- **422 Unprocessable Entity**: Malformed UUID.

---

## 4. Local Setup & Testing

<!-- minh code: Essential commands to start services and run automated tests locally -->

```bash
cd backend

# 1. Start postgres container
docker compose up -d db

# 2. Setup virtual environment & dependencies
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements-dev.txt

# 3. Apply alembic migrations
alembic upgrade head

# 4. Start local development server
uvicorn app.main:app --reload

# 5. Run test suite (executes in-memory SQLite by default)
pytest -q
```
