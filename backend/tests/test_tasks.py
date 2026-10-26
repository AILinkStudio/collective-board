import uuid

VALID = {
    "title": "Build the task board",
    "description": "Create the main task board UI",
    "assignee": "Bangkit",
    "status": "Todo",
}


def create(client, **overrides):
    return client.post("/api/tasks", json={**VALID, **overrides})


# ---------------------------------------------------------------- create
def test_create_returns_201_with_generated_fields(client):
    r = create(client)
    assert r.status_code == 201
    body = r.json()
    assert uuid.UUID(body["id"])
    assert {k: body[k] for k in VALID} == VALID
    assert body["created_at"] and body["updated_at"]
    assert body["created_at"] == body["updated_at"]


def test_create_defaults_status_todo_and_description_null(client):
    r = client.post("/api/tasks", json={"title": "x", "assignee": "Minh"})
    assert r.status_code == 201
    assert r.json()["status"] == "Todo"
    assert r.json()["description"] is None


def test_create_trims_title(client):
    assert create(client, title="  hello  ").json()["title"] == "hello"


def test_create_accepts_all_statuses_and_assignees(client):
    for s in ["Todo", "In Progress", "In Review", "Done"]:
        assert create(client, status=s).json()["status"] == s
    for a in ["Usman", "Minh", "Bangkit", "Faid", "Pratik"]:
        assert create(client, assignee=a).json()["assignee"] == a


def test_create_validation_errors_422(client):
    bad_payloads = [
        {**VALID, "title": ""},
        {**VALID, "title": "   "},
        {**VALID, "title": "x" * 201},
        {**VALID, "assignee": "Nobody"},
        {**VALID, "status": "Blocked"},
        {**VALID, "unknown_field": 1},
        {k: v for k, v in VALID.items() if k != "title"},
        {k: v for k, v in VALID.items() if k != "assignee"},
    ]
    for payload in bad_payloads:
        r = client.post("/api/tasks", json=payload)
        assert r.status_code == 422, payload
        assert "detail" in r.json()


# ---------------------------------------------------------------- list
def test_list_empty(client):
    r = client.get("/api/tasks")
    assert r.status_code == 200 and r.json() == []


def test_list_returns_all_oldest_first(client):
    ids = [create(client, title=f"t{i}").json()["id"] for i in range(3)]
    r = client.get("/api/tasks")
    assert r.status_code == 200
    assert [t["id"] for t in r.json()] == ids


def test_list_filters(client):
    create(client, title="a", assignee="Minh", status="Done")
    create(client, title="b", assignee="Faid", status="Todo")
    assert [t["title"] for t in client.get("/api/tasks?status=Done").json()] == ["a"]
    assert [t["title"] for t in client.get("/api/tasks?assignee=Faid").json()] == ["b"]
    assert client.get("/api/tasks?status=Nope").status_code == 422


# ---------------------------------------------------------------- patch
def test_patch_status_only_keeps_other_fields_and_bumps_updated_at(client):
    task = create(client).json()
    r = client.patch(f"/api/tasks/{task['id']}", json={"status": "In Progress"})
    assert r.status_code == 200
    body = r.json()
    assert body["status"] == "In Progress"
    assert body["title"] == task["title"]
    assert body["assignee"] == task["assignee"]
    assert body["created_at"] == task["created_at"]
    assert body["updated_at"] > task["updated_at"]


def test_patch_multiple_fields_and_persists(client):
    task = create(client).json()
    client.patch(
        f"/api/tasks/{task['id']}",
        json={"description": "new", "assignee": "Pratik", "title": "renamed"},
    )
    got = client.get("/api/tasks").json()[0]
    assert (got["description"], got["assignee"], got["title"]) == (
        "new", "Pratik", "renamed",
    )


def test_patch_description_null_clears_it(client):
    task = create(client).json()
    r = client.patch(f"/api/tasks/{task['id']}", json={"description": None})
    assert r.status_code == 200 and r.json()["description"] is None


def test_patch_empty_body_is_noop(client):
    task = create(client).json()
    r = client.patch(f"/api/tasks/{task['id']}", json={})
    assert r.status_code == 200
    assert r.json()["updated_at"] == task["updated_at"]


def test_patch_validation_errors_422(client):
    task = create(client).json()
    url = f"/api/tasks/{task['id']}"
    for payload in [
        {"status": "Blocked"},
        {"assignee": "Nobody"},
        {"title": "  "},
        {"title": None},
        {"status": None},
        {"assignee": None},
        {"id": "hacked"},
        {"created_at": "2020-01-01T00:00:00Z"},
    ]:
        assert client.patch(url, json=payload).status_code == 422, payload


def test_patch_missing_task_404(client):
    r = client.patch(f"/api/tasks/{uuid.uuid4()}", json={"status": "Done"})
    assert r.status_code == 404
    assert "not found" in r.json()["detail"].lower()


# ---------------------------------------------------------------- delete
def test_delete_204_then_gone(client):
    task = create(client).json()
    r = client.delete(f"/api/tasks/{task['id']}")
    assert r.status_code == 204 and r.content == b""
    assert client.get("/api/tasks").json() == []
    assert client.delete(f"/api/tasks/{task['id']}").status_code == 404


def test_delete_missing_404(client):
    assert client.delete(f"/api/tasks/{uuid.uuid4()}").status_code == 404


def test_malformed_id_422(client):
    assert client.delete("/api/tasks/not-a-uuid").status_code == 422


# ---------------------------------------------------------------- meta
def test_health(client):
    assert client.get("/api/health").json() == {"status": "ok"}


def test_cors_allows_vite_origin(client):
    r = client.get("/api/tasks", headers={"Origin": "http://localhost:5173"})
    assert r.headers["access-control-allow-origin"] == "http://localhost:5173"


def test_settings_parse_comma_separated_cors_from_env(monkeypatch):
    from app.config import Settings

    monkeypatch.setenv("CORS_ORIGINS", "http://a.com, http://b.com")
    assert Settings().cors_origin_list == ["http://a.com", "http://b.com"]
