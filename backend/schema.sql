-- =============================================================================
-- CollectiveBoard PostgreSQL Schema
-- Corresponding to Alembic revision: 3edd104d2c48 (create tasks table)
-- =============================================================================

CREATE TABLE IF NOT EXISTS tasks (
    id UUID NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    assignee VARCHAR(20) NOT NULL,
    status VARCHAR(20) DEFAULT 'Todo' NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
    CONSTRAINT pk_tasks PRIMARY KEY (id),
    CONSTRAINT ck_tasks_assignee CHECK (assignee IN ('Usman', 'Minh', 'Bangkit', 'Faid', 'Pratik')),
    CONSTRAINT ck_tasks_status CHECK (status IN ('Todo', 'In Progress', 'In Review', 'Done'))
);

-- =============================================================================
-- Sample Seed Data (Optional)
-- =============================================================================
INSERT INTO tasks (id, title, description, assignee, status, created_at, updated_at)
VALUES
    (
        'a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d',
        'Set up project repository and architecture',
        'Scaffold React frontend and FastAPI backend with PostgreSQL integration.',
        'Minh',
        'Done',
        now(),
        now()
    ),
    (
        'b2c3d4e5-f6a7-8b9c-0d1e-2f3a4b5c6d7e',
        'Implement database migrations with Alembic',
        'Define SQLModel Task schema and configure Alembic migration scripts.',
        'Usman',
        'Done',
        now(),
        now()
    ),
    (
        'c3d4e5f6-a7b8-9c0d-1e2f-3a4b5c6d7e8f',
        'Implement task CRUD REST API endpoints',
        'Create GET /api/tasks, POST /api/tasks, PATCH /api/tasks/{id}, DELETE /api/tasks/{id} with validation.',
        'Faid',
        'In Review',
        now(),
        now()
    ),
    (
        'd4e5f6a7-b8c9-0d1e-2f3a-4b5c6d7e8f9a',
        'Design Task Board UI and responsive layout',
        'Build 4-column board (Todo, In Progress, In Review, Done) with Tailwind CSS.',
        'Bangkit',
        'In Progress',
        now(),
        now()
    ),
    (
        'e5f6a7b8-c9d0-1e2f-3a4b-5c6d7e8f9a0b',
        'Connect frontend to backend REST API',
        'Integrate task fetch, create, update, and delete calls from the frontend.',
        'Pratik',
        'Todo',
        now(),
        now()
    )
ON CONFLICT (id) DO NOTHING;
