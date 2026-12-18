# CollectiveBoard — Testing Notes

## Automated backend tests

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate   # Windows: .\.venv\Scripts\Activate.ps1
pip install -r requirements-dev.txt
# ensure DATABASE_URL points at a test Postgres (docker compose up -d db)
pytest
```

## Manual end-to-end checklist

Prerequisites: PostgreSQL running, backend on port 8000, frontend with `VITE_API_BASE_URL` pointing at the backend.

| # | Workflow | Expected |
|---|----------|----------|
| 1 | Open the board | Tasks load from `GET /api/tasks` (or empty board) |
| 2 | Create task with title + assignee | Card appears; `POST /api/tasks` returns 201 |
| 3 | Create with blank title | Form validation blocks submit |
| 4 | Edit description / assignee / status | UI updates after `PATCH /api/tasks/{id}` |
| 5 | Refresh browser | Data still present (DB persistence) |
| 6 | Delete task | Card removed after `DELETE` 204 |
| 7 | Stop backend, reload | Clear network/API error message in UI |
| 8 | Invalid assignee via API (curl) | 422 from backend |

Document any failures as GitHub Issues with reproduction steps, expected vs actual behavior.

## Known limitations (trial scope)

- No authentication or multi-user sessions.
- No drag-and-drop; status changes via form/select.
- Deployment is intentionally simple (Vercel + Render + Neon); not production-hardened.
