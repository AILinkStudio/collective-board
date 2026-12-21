# CollectiveBoard — Remote Tech Collective Trial Project

## 1. Project Overview

**CollectiveBoard** is a small task-management web application developed by the Remote Tech Collective as its first collaborative trial project.

The application allows users to create tasks, assign them to team members, update their status, and track progress through a simple task board.

| Project Detail | Description |
|---|---|
| Project name | CollectiveBoard |
| Organization | Remote Tech Collective |
| Project stage | Trial / prototype |
| Team size | 5 members |
| Trial duration | Maximum 3 days |
| Development approach | Collaborative, remote, and project-based |

The purpose is to build a working application while testing how effectively we collaborate as a remote team.

## 2. Why Are We Building This?

The Remote Tech Collective aims to bring independent technology professionals together to deliver client projects and develop our own digital products.

Before taking on actual client work or committing to larger internal products, we need practical experience working together.

This trial will help us evaluate:

- How we divide responsibilities and coordinate dependent tasks.
- How we communicate questions, blockers, and progress.
- How we use Git and GitHub for collaborative development.
- How we review each other's work and respond to feedback.
- How we troubleshoot technical and integration problems.
- How reliably we deliver the work we commit to.
- How we can improve our working process as a team.

The goal is not to prove that we are perfect developers. It is to learn, collaborate, and deliver something useful together.

## 3. What Are We Building?

We are building a simple task-management application organized around a board with four status columns:

- **Todo:** Work that has not started.
- **In Progress:** Work currently being done.
- **In Review:** Work awaiting review or verification.
- **Done:** Completed work.

Each task contains the following information:

- `id`: Unique task identifier.
- `title`: Task title; required.
- `description`: Optional description.
- `assignee`: Team member responsible for the task.
- `status`: Current task status.
- `created_at`: Task creation timestamp.
- `updated_at`: Timestamp of the most recent update.

The application uses a predefined list of team members. User registration and authentication are outside the scope of this trial.

### 3.1 Core Features

#### A. View Tasks

Users can view existing tasks organized by their current status.

#### B. Create Tasks

Users can create tasks by providing a title, an optional description, an assignee, and a status.

The title is required and must not be blank.

#### C. Assign Tasks

Users can assign tasks to one of the five trial team members:

- Usman
- Minh
- Bangkit
- Faid
- Pratik

#### D. Update Tasks

Users can edit task descriptions and change their assignee or status.

A simple form or dropdown-based interaction is sufficient. Drag-and-drop functionality is not required.

#### E. Delete Tasks

Users can remove a task when necessary.

#### F. Persist Task Data

Tasks are stored in the database so that their information remains available after refreshing the application.

The frontend does not rely solely on temporary browser state for persistence.

## 4. Expected User Workflow

The basic user workflow is:

1. Open the application.
2. View existing tasks on the board.
3. Create a new task.
4. Assign the task to a team member.
5. Change the task's status as work progresses.
6. Edit task information when necessary.
7. Refresh the application and verify that task data remains available.
8. Delete a task when required.

The priority is a working end-to-end workflow rather than extensive visual polish or additional features.

## 5. Project Scope and Limitations

The three-day limit requires us to keep the application small and manageable.

### Included in the MVP

- Task creation.
- Task listing and status-based organization.
- Task assignment to predefined team members.
- Task editing and status updates.
- Task deletion.
- Database persistence.
- Basic input validation.
- Basic error handling.
- Testing of core user workflows.
- Deployment to a public URL.

### Outside the Scope

We will not intentionally implement:

- User registration or authentication.
- Payments or subscriptions.
- Real-time collaborative editing.
- Chat or notification systems.
- AI features.
- A separate mobile application.
- Complex permissions or administration.
- Drag-and-drop task management.
- Elaborate animations or unnecessary UI features.
- Complex infrastructure or microservices.

Additional features must be discussed and approved by the team. They should not delay the core functionality.

## 6. Agreed Technology Stack

The following is our selected technology stack for the trial.

| Component | Technology | Purpose |
|---|---|---|
| Frontend framework | React | Build the task board and user interface |
| Frontend tooling | Vite | Development server and production build |
| Frontend language | TypeScript | Define data types and catch type-related mistakes |
| Styling | Tailwind CSS | Style the user interface |
| Backend | Python + FastAPI | Implement the REST API |
| Database | PostgreSQL | Persist application data |
| Database integration | SQLModel | Define models and interact with the database |
| Version control | Git | Track changes and collaborate on code |
| Repository and project management | GitHub | Manage code, Issues, Pull Requests, and project progress |
| Frontend hosting | Cloudflare Pages | Host the React + Vite frontend |
| Backend hosting | Railway | Run the FastAPI backend |
| Database hosting | Neon | Provide managed PostgreSQL hosting |

The implementation should remain straightforward. We should avoid introducing additional frameworks, libraries, services, or infrastructure unless there is a clear need.

Hosting configuration may be adjusted if a practical deployment issue arises, provided the team agrees and the required functionality remains achievable.

## 7. Application Architecture

CollectiveBoard uses a separate frontend and backend connected through a REST API.

### 7.1 Application Architecture

```text
┌─────────────────────────────┐
│        React + Vite         │
│      TypeScript + Tailwind  │
│                             │
│  Task Board and Task Forms  │
└──────────────┬──────────────┘
               │
               │ HTTP / JSON
               ▼
┌─────────────────────────────┐
│       Python + FastAPI      │
│                             │
│  Validation and Task CRUD   │
└──────────────┬──────────────┘
               │
               ▼
┌─────────────────────────────┐
│      PostgreSQL + SQLModel  │
│                             │
│       Persistent Data       │
└─────────────────────────────┘
```

### 7.2 Frontend

The frontend is responsible for:

- Displaying the task board and its four status columns.
- Rendering task cards.
- Providing task creation and editing forms.
- Allowing users to change assignments and statuses.
- Sending API requests to the backend.
- Displaying basic loading states and error messages.

### 7.3 Backend

The backend is responsible for:

- Handling task creation, retrieval, updates, and deletion.
- Validating incoming request data.
- Applying the agreed task model and status values.
- Interacting with PostgreSQL through SQLModel.
- Returning consistent JSON responses and appropriate HTTP status codes.

### 7.4 Database

The database stores the task records and their relevant fields.

Database credentials must be stored in environment variables and must never be committed to the repository.

### 7.5 Deployment

The deployed application uses the following architecture:

- **Frontend:** Cloudflare Pages — https://collective-board.pages.dev
- **Backend:** Railway — https://collective-board-production.up.railway.app
- **Database:** Neon PostgreSQL.

The deployed application follows this request flow:

```text
User's Browser
      │
      ▼
Cloudflare Pages
(React + Vite Frontend)
      │
      │ HTTPS / REST API
      ▼
Railway
(FastAPI Backend)
      │
      │ Database Connection
      ▼
Neon
(PostgreSQL Database)
```

The deployed frontend communicates with the deployed backend, and the backend connects to the cloud database.

The application uses environment variables rather than hardcoded production credentials.

## 8. Initial API Expectations

The frontend and backend use the following API contract.

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/tasks` | Retrieve all tasks |
| `POST` | `/api/tasks` | Create a task |
| `PATCH` | `/api/tasks/{id}` | Update an existing task |
| `DELETE` | `/api/tasks/{id}` | Delete a task |

### Basic API Requirements

- Task titles must not be blank.
- Task status values must follow the agreed status options.
- Required fields must be validated.
- Missing tasks should produce an appropriate not-found response.
- Invalid requests should return clear error information.
- Successful creation and updates must be reflected on the board.
- Changes must persist in the database.

The frontend and backend should maintain a consistent task model and API contract.

## 9. Development and Collaboration Workflow

GitHub is our central place for managing project work and documenting technical decisions.

### 9.1 Issue-Based Work

Each member should:

1. Read the assigned GitHub Issue and acceptance criteria.
2. Clarify requirements and dependencies.
3. Move the Issue to **In Progress** when work begins.
4. Create an appropriate feature branch.
5. Implement and test the changes.
6. Commit changes with meaningful commit messages.
7. Open a Pull Request when the work is ready for review.
8. Address review comments and make necessary changes.
9. Merge the approved changes into `main`.
10. Update and close the Issue when the work is complete.

### 9.2 Branch and Pull Request Rules

- Do not push directly to `main`.
- Use separate branches for individual tasks or changes.
- Open a Pull Request for code intended to enter `main`.
- Obtain at least one review before merging, following the agreed workflow.
- Resolve relevant review discussions before merging.
- Keep changes focused and avoid unrelated modifications in the same Pull Request.

### 9.3 Communication

We will use:

- **GitHub Issues:** Task-specific questions, progress, and blockers.
- **Pull Requests:** Code review, implementation discussion, and change requests.
- **GitHub Discussions:** Broader technical discussions and team decisions.
- **WhatsApp:** Convenient day-to-day team coordination.

Important technical decisions must be recorded in GitHub so everyone can find them later.

### 9.4 Handling Blockers

If a member becomes blocked, they should communicate the problem as early as possible, explain what they tried, and identify the help they need.

Members should also communicate promptly if a task is likely to be delayed.

The objective is to resolve blockers collaboratively rather than allow work to stall silently.

## 10. Initial Work Allocation

The following responsibilities applied to this trial. They may be adjusted by agreement if a practical need arises.

| Member | GitHub Issues | Primary Responsibility |
|---|---|---|
| Usman | #1, #8, #9 | Project setup, deployment, final documentation, and demo |
| Minh | #2, #3 | Database schema, task model, and backend REST API |
| Bangkit | #4, #5 | Task board UI and task creation/editing interface |
| Pratik | #6 | Frontend/backend integration |
| Faid | #7 | Integration testing and quality assurance |

Each Issue has a primary owner, but the project remains a shared responsibility.

Members should coordinate when their tasks depend on each other, review one another's work, and help resolve technical problems when appropriate.

### Important Dependencies

- The frontend and backend must follow the same task model and API contract.
- Bangkit may use temporary mock data while the backend is being developed.
- Pratik should coordinate with Minh and Bangkit before and during integration.
- Faid should begin preparing tests early and test available functionality throughout development.
- Usman should coordinate the repository setup, deployment preparation, and final integration without becoming the bottleneck for everyone's work.

## 11. Testing and Quality Assurance

Testing should focus first on the core workflows.

### Essential Manual Tests

- View the task board.
- Create a task with valid information.
- Reject a task with a blank title.
- Assign a task to a team member.
- Update its description and status.
- Verify that it appears in the correct status column.
- Refresh the application and verify persistence.
- Delete a task.
- Confirm that basic errors are handled clearly.

### Automated Testing

We added automated backend tests and used manual end-to-end testing to verify the core application workflows.

Automated testing is a learning opportunity during this trial, but it should not prevent the team from delivering the core application.

Faid led the testing effort and recorded discovered bugs as GitHub Issues with clear reproduction steps.

Additional testing notes are available in [TESTING.md](TESTING.md).

## 12. Definition of Done

A feature or task is considered complete when:

- Its agreed functionality has been implemented.
- Its acceptance criteria have been checked.
- Relevant basic tests have passed.
- Changes have been committed to the appropriate branch.
- A Pull Request has been reviewed and merged.
- Relevant documentation has been updated.
- The associated GitHub Issue and Project Board reflect the actual status.

For the complete application, our primary objective is a working end-to-end task-management workflow.

## 13. Definition of Success

By the end of the trial, we aimed to have:

- A working task-management application.
- The ability to create, view, assign, update, and delete tasks.
- Correct task status handling.
- Persistent task data.
- Basic validation and error handling.
- Reviewed contributions integrated into `main`.
- Clear local setup instructions.
- A public deployment.
- A short team demonstration.
- A retrospective identifying what worked, what did not, and what we should improve.

The application has been deployed publicly, and its core task operations have been tested against the live backend and database.

The purpose of the trial remains broader than the application itself: evaluating how effectively we can work together as a remote team.

## 14. Three-Day Trial Plan

### Day 1 — Plan and Build

- Confirm the stack and API contract.
- Establish the project structure and local development setup.
- Begin implementation of assigned Issues.
- Establish the Git and Pull Request workflow.
- Identify dependencies and blockers.
- Conduct an end-of-day progress check.

**Day 1 objective:** The foundation is ready, the team has started development, and work is visible in GitHub.

### Day 2 — Integrate and Test

- Review and merge working contributions.
- Connect the frontend to the backend API.
- Test the core user workflows.
- Fix integration problems.
- Prepare the database and hosting configuration.
- Identify the remaining work for final delivery.

**Day 2 objective:** The main application components work together, and remaining blockers are understood.

### Day 3 — Deliver and Review

- Finish the essential functionality.
- Fix remaining core bugs.
- Integrate the stable version into `main`.
- Deploy and test the application.
- Finish documentation.
- Conduct the final demonstration.
- Hold a team retrospective.

**Day 3 objective:** Deliver the best working version possible and learn from the experience.

## 15. Final Review and Learning

After the trial, the team will review both the application and the collaboration process.

We will discuss:

- What went well.
- What caused delays or confusion.
- Whether task ownership was appropriate.
- Whether communication and reviews were effective.
- How well the technology stack suited the project.
- What each member learned.
- What we should improve before starting a client project or developing our own product.

The objective is to understand our collective capabilities and identify practical improvements to our workflow.

The lessons learned will help us shape the Remote Tech Collective's future operating rules, decision-making process, and team constitution.

## Our Guiding Principle

**Build something small. Work together. Deliver what we can. Learn from the experience. Improve as a team.**

## 16. Local Development Setup

Follow these instructions to set up CollectiveBoard on your computer.

### 16.1 Prerequisites

Install the following tools:

- Git
- Node.js and npm
- Python 3.11
- Docker Desktop (for running the local PostgreSQL database)

The local backend requires a PostgreSQL database. The repository's Docker Compose configuration provides the database service.

The deployed application uses Neon PostgreSQL, so a local PostgreSQL installation is not required just to access the public application.

### 16.2 Get the Project

Clone the repository and enter its root directory:

```bash
git clone <REPOSITORY_URL>
cd collective-board
```

Replace `<REPOSITORY_URL>` with the repository's actual GitHub URL.

### 16.3 Start the Frontend

Open a terminal in the repository root and run:

```bash
cd frontend
npm install
npm run dev
```

On Windows PowerShell, if the execution policy prevents `npm` from running, use `npm.cmd` instead:

```powershell
npm.cmd install
npm.cmd run dev
```

Vite will display the local development URL in the terminal, usually:

`http://localhost:5173`

Open that address in your browser.

To create a production build, run:

```bash
npm run build
```

On Windows PowerShell, use `npm.cmd run build` if necessary.

### 16.4 Start the Backend

Open a separate terminal in the repository root.

#### 1. Start PostgreSQL (Docker)

Make sure Docker Desktop is running, then execute:

```bash
cd backend
docker compose up -d db
```

#### 2. Set Up the Environment, Run Migrations, and Start the Server

##### Windows PowerShell

```powershell
cd backend
py -3.11 -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements-dev.txt
copy .env.example .env

# Run database migrations
alembic upgrade head

# Optional: Seed sample tasks
python -m app.seed

# Start the development server
uvicorn app.main:app --reload --port 8000
```

##### macOS and Linux

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements-dev.txt
cp .env.example .env

# Run database migrations
alembic upgrade head

# Optional: Seed sample tasks
python -m app.seed

# Start the development server
uvicorn app.main:app --reload --port 8000
```

The backend should be available at:

- API root: `http://127.0.0.1:8000/`
- Health check: `http://127.0.0.1:8000/api/health`
- Interactive API documentation: `http://127.0.0.1:8000/docs`
- Backend documentation and database schema: see [backend/README.md](backend/README.md) and [backend/schema.sql](backend/schema.sql).

Keep the backend terminal open while using the server. Press `Ctrl+C` to stop it.

### 16.5 Environment Configuration

The repository contains example environment files:

- `frontend/.env.example` — contains the frontend API base URL:
  `VITE_API_BASE_URL=http://localhost:8000`
- `backend/.env.example` — contains the default local PostgreSQL connection URL matching `docker-compose.yml`.

For local development, copy the example files to `.env` and adjust their values only when necessary.

Production environment variables are configured through the hosting platforms' dashboards.

**Cloudflare Pages:**

| Variable | Value |
|---|---|
| `VITE_API_BASE_URL` | `https://collective-board-production.up.railway.app` |

**Railway:**

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Neon PostgreSQL connection string |
| `CORS_ORIGINS` | `https://collective-board.pages.dev` |

The actual database connection string is a secret and must not be added to this README or committed to Git.

Real `.env` files must not be committed to Git. The root `.gitignore` is configured to exclude environment files while allowing `.env.example` files to be committed.

### 16.6 Development Notes

- Run the frontend and backend in separate terminals.
- Install dependencies separately for each part of the project.
- Do not commit `node_modules`, `dist`, `.venv`, or real environment files.
- Make changes on an appropriate feature branch rather than pushing directly to `main`.
- Submit a Pull Request for review before merging.
- Check GitHub Issues for assigned tasks, acceptance criteria, and dependencies.

The frontend communicates with the backend through `frontend/src/features/tasks/api.ts`.

Set `VITE_API_BASE_URL` (see `frontend/.env.example`) so the Vite application can reach the FastAPI server.

Mock data is no longer used for the live task board. Task data is retrieved from and persisted through the backend API.

### 16.7 Manual Test Checklist (Core Workflows)

Use this checklist against a running backend and frontend, either locally or in the deployed environment.

1. **Load board** — Refresh the application; tasks appear in the correct status columns, or the board is empty if the database has no rows.
2. **Create task** — Submit a valid title and assignee; the new card appears in the chosen column without a full page reload.
3. **Reject empty title** — Blank or whitespace-only titles are blocked in the form.
4. **Edit description / assignee / status** — Changes are reflected in the UI after the request succeeds.
5. **Persist after refresh** — Create or edit a task, then refresh the browser; the same data is still present in PostgreSQL, not only in client state.
6. **Delete task** — Confirm deletion removes the card after the backend responds successfully.
7. **API errors** — In local testing, stop the backend briefly or point `VITE_API_BASE_URL` at an invalid host; the UI should show a clear error instead of failing silently.
8. **CORS / environment** — From the deployed frontend origin, create and list tasks successfully with the production environment variables configured.

When testing the deployed application, use temporary test tasks and remove them after testing so the shared database is not unnecessarily filled with test data.

Optional: run backend automated tests with:

```bash
cd backend
pytest
```

See [TESTING.md](TESTING.md) for the separate testing notes and checklist.

### 16.8 Deployment Overview

CollectiveBoard is deployed using Cloudflare Pages, Railway, and Neon PostgreSQL.

#### Hosting Configuration

| Layer | Service | Configuration |
|---|---|---|
| Frontend | Cloudflare Pages | React + Vite; root directory `frontend`; build command `npm run build`; output directory `dist` |
| Backend | Railway | FastAPI; root directory `/backend`; custom start command runs migrations and starts Uvicorn |
| Database | Neon | Managed PostgreSQL database connected to the Railway backend |

#### Production URLs

| Component | URL |
|---|---|
| Frontend application | https://collective-board.pages.dev |
| Backend API | https://collective-board-production.up.railway.app |
| Backend health check | https://collective-board-production.up.railway.app/api/health |

#### Deployment Environment Variables

**Cloudflare Pages**

```text
VITE_API_BASE_URL=https://collective-board-production.up.railway.app
```

**Railway**

```text
DATABASE_URL=<Neon PostgreSQL connection string>
CORS_ORIGINS=https://collective-board.pages.dev
```

The database connection string must remain private and must only be stored in Railway's environment variable configuration.

#### Backend Start Command

Railway uses the following start command:

```bash
alembic upgrade head && uvicorn main:app --host 0.0.0.0 --port $PORT
```

The command runs database migrations before starting the FastAPI application.

#### Deployment Verification

The deployment was verified through the following checks:

1. The backend health endpoint returned a successful response.
2. The frontend loaded from its public Cloudflare Pages URL.
3. The frontend successfully communicated with the Railway backend.
4. Task creation worked through the live application.
5. Task updates worked through the live application.
6. Changes remained available after refreshing the application.
7. Task deletion worked through the live application.

The live application is available at:

https://collective-board.pages.dev

#### Deployment and Security Notes

- Keep database credentials and other secrets out of Git.
- Configure production environment variables through the hosting platforms.
- Keep the frontend API URL aligned with the deployed backend URL.
- Keep the backend CORS configuration aligned with the deployed frontend origin.
- Review deployment logs if a build or deployment fails.
- This is a trial/prototype deployment and is not yet hardened for production use with authentication, user permissions, or advanced security controls.
