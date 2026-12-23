# CollectiveBoard

**A lightweight, full-stack task management application built by AILinkStudio.**

CollectiveBoard is a collaborative task management web application that helps teams organize work, assign responsibilities, and track progress through a simple Kanban-style board.

Developed as a collaborative team project, CollectiveBoard demonstrates AILinkStudio's ability to plan, build, integrate, test, and deploy a full-stack web application.

**Live Application:** https://collective-board.pages.dev

**GitHub Repository:** https://github.com/AILinkStudio/collective-board

---

## 1. Project Overview

CollectiveBoard provides a centralized board where users can create tasks, assign them to team members, update their status, and track progress throughout the workflow.

Tasks are organized into four status columns:

- **Todo:** Work that has not started.
- **In Progress:** Work currently being done.
- **In Review:** Work awaiting review or verification.
- **Done:** Completed work.

The application uses a separate frontend and backend, with PostgreSQL providing persistent data storage.

| Project Detail | Description |
|---|---|
| Project name | CollectiveBoard |
| Developer | AILinkStudio |
| Project type | Full-stack web application |
| Project origin | Remote Tech Collective collaborative trial |
| Team size | 5 members |
| Frontend hosting | Cloudflare Pages |
| Backend hosting | Railway |
| Database hosting | Neon PostgreSQL |
| Current status | Deployed and functional |

## 2. Key Features

### Task Management

- View tasks organized into four status columns.
- Create tasks with a title, description, assignee, and status.
- Edit existing task information.
- Update task assignments and statuses.
- Delete tasks when they are no longer needed.

### Task Organization

- Assign tasks to predefined team members.
- Track task progress through the Kanban workflow.
- Keep task information organized in one place.

### Data Persistence

- Store task records in PostgreSQL.
- Retrieve task information through the backend API.
- Preserve changes after refreshing the application.

### Validation and Error Handling

- Validate required task information.
- Prevent blank or whitespace-only task titles.
- Validate incoming API requests.
- Return appropriate HTTP status codes and error responses.
- Handle basic frontend loading and API error states.

## 3. Technology Stack

CollectiveBoard uses the following technologies:

| Component | Technology | Purpose |
|---|---|---|
| Frontend framework | React | Build the user interface |
| Frontend tooling | Vite | Development server and production builds |
| Frontend language | TypeScript | Type safety and maintainable code |
| Styling | Tailwind CSS | User interface styling |
| Backend | Python + FastAPI | REST API and application logic |
| Database integration | SQLModel | Database models and interactions |
| Database | PostgreSQL | Persistent data storage |
| Database migrations | Alembic | Manage database schema changes |
| Version control | Git | Source code management |
| Repository hosting | GitHub | Collaboration and project management |
| Frontend hosting | Cloudflare Pages | Deploy the frontend |
| Backend hosting | Railway | Deploy the API |
| Database hosting | Neon | Managed PostgreSQL hosting |

## 4. Application Architecture

CollectiveBoard follows a three-layer architecture consisting of a frontend, backend API, and database.

### Architecture Overview

```text
┌─────────────────────────────┐
│        React + Vite         │
│      TypeScript + Tailwind  │
│                             │
│  Task Board and Task Forms  │
└──────────────┬──────────────┘
               │
               │ HTTPS / JSON
               ▼
┌─────────────────────────────┐
│       Python + FastAPI      │
│                             │
│  Validation and Task CRUD   │
└──────────────┬──────────────┘
               │
               │ Database Connection
               ▼
┌─────────────────────────────┐
│      PostgreSQL + SQLModel  │
│                             │
│       Persistent Data       │
└─────────────────────────────┘
```

### Frontend

The React frontend is responsible for:

- Displaying the task board and its four status columns.
- Rendering individual task cards.
- Providing task creation and editing forms.
- Allowing users to update assignments and statuses.
- Communicating with the backend through API requests.
- Displaying loading states and error messages.

### Backend

The FastAPI backend is responsible for:

- Handling task creation, retrieval, updates, and deletion.
- Validating incoming request data.
- Enforcing task model and status requirements.
- Interacting with PostgreSQL through SQLModel.
- Returning JSON responses and appropriate HTTP status codes.

### Database

PostgreSQL stores task records and their associated information.

Database schema changes are managed through Alembic migrations.

Sensitive database credentials are configured through environment variables rather than being committed to the repository.

## 5. API Overview

The application exposes a REST API for task management.

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/tasks` | Retrieve all tasks |
| `POST` | `/api/tasks` | Create a task |
| `PATCH` | `/api/tasks/{id}` | Update an existing task |
| `DELETE` | `/api/tasks/{id}` | Delete a task |

### API Requirements

- Task titles must not be blank.
- Task statuses must follow the supported status values.
- Required fields are validated.
- Missing tasks return an appropriate not-found response.
- Invalid requests return relevant error information.
- Successful changes are persisted in the database.

For detailed endpoint documentation, request and response examples, validation rules, and error handling, see:

[Backend API Documentation](backend/API_DOCS.md)

## 6. Team Collaboration and Contributions

CollectiveBoard was developed collaboratively by a five-member team.

The project originated as a Remote Tech Collective trial, providing an opportunity to evaluate collaborative development practices through a complete software delivery cycle.

### Team Responsibilities

| Team Member | Primary Contributions |
|---|---|
| Usman | Project setup, deployment, integration coordination, documentation, and demonstration |
| Minh | Database schema, task models, and backend REST API |
| Bangkit | Task board interface and task creation/editing UI |
| Pratik | Frontend and backend integration |
| Faid | Integration testing and quality assurance |

The responsibilities were distributed across the team, with collaboration and coordination throughout development.

### Development Workflow

GitHub was used as the central platform for collaborative development.

The team used:

- **GitHub Issues:** Task assignments, requirements, and progress tracking.
- **Feature branches:** Isolated development of individual tasks.
- **Pull Requests:** Code review and integration.
- **GitHub Discussions:** Technical discussions and decisions.
- **WhatsApp:** Day-to-day team coordination.

The development process emphasized clear task ownership, communication, code reviews, and collaborative problem-solving.

## 7. Testing and Quality Assurance

Testing focused on verifying the application's core functionality and ensuring that the frontend, backend, and database work together correctly.

### Manual Testing

The following workflows were tested:

- Loading and viewing the task board.
- Creating tasks with valid information.
- Rejecting blank task titles.
- Assigning tasks to team members.
- Editing task descriptions and assignments.
- Updating task statuses.
- Moving tasks between status columns through status updates.
- Verifying database persistence after refreshing the application.
- Deleting tasks.
- Handling basic API and application errors.

### Automated Testing

Automated backend tests were implemented to verify important application behavior.

The project also underwent integration testing and live deployment verification.

For testing instructions and additional details, see:

[Testing Documentation](TESTING.md)

## 8. Live Deployment

CollectiveBoard is deployed using Cloudflare Pages, Railway, and Neon PostgreSQL.

### Deployment Architecture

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

### Production URLs

| Component | Platform | URL |
|---|---|---|
| Frontend application | Cloudflare Pages | https://collective-board.pages.dev |
| Backend API | Railway | https://collective-board-production.up.railway.app |
| Backend health check | Railway | https://collective-board-production.up.railway.app/api/health |
| Database | Neon | Managed PostgreSQL |

### Hosting Configuration

**Frontend — Cloudflare Pages**

- Framework: React + Vite
- Root directory: `frontend`
- Build command: `npm run build`
- Output directory: `dist`

**Backend — Railway**

- Application: FastAPI
- Root directory: `/backend`
- Database: Neon PostgreSQL
- Start command:

```bash
alembic upgrade head && uvicorn main:app --host 0.0.0.0 --port $PORT
```

**Database — Neon**

Neon provides the managed PostgreSQL database used by the deployed backend.

### Environment Variables

The frontend uses:

```text
VITE_API_BASE_URL=https://collective-board-production.up.railway.app
```

The backend uses:

```text
DATABASE_URL=<Neon PostgreSQL connection string>
CORS_ORIGINS=https://collective-board.pages.dev
```

Actual database credentials and other sensitive values are stored in the hosting platform's environment configuration and are never committed to Git.

### Deployment Verification

The deployed application was verified through the following checks:

1. The backend health endpoint returned a successful response.
2. The frontend loaded successfully from Cloudflare Pages.
3. The frontend communicated with the Railway backend.
4. Task creation worked through the live application.
5. Task updates worked through the live application.
6. Changes remained available after refreshing the application.
7. Task deletion worked through the live application.

**Try the application:** https://collective-board.pages.dev

## 9. Project Scope and Limitations

CollectiveBoard was intentionally designed as a lightweight task management MVP.

### Included Functionality

- Task creation and retrieval.
- Task assignment.
- Task editing and status updates.
- Task deletion.
- Four-column Kanban workflow.
- PostgreSQL data persistence.
- Basic validation and error handling.
- REST API integration.
- Public deployment.

### Not Included

The current implementation does not include:

- User registration or authentication.
- Individual user accounts.
- Role-based permissions or access control.
- Real-time collaborative editing.
- Chat or notification systems.
- Payments or subscriptions.
- AI-powered functionality.
- A separate mobile application.
- Drag-and-drop task management.

The application uses a predefined list of team members rather than authenticated user accounts.

**Deployment note:** CollectiveBoard is a functional trial/prototype application. It has not undergone the security hardening required for unrestricted production use with authentication, user permissions, and advanced access controls.

## 10. Local Development Setup

Follow these instructions to run CollectiveBoard locally.

### 10.1 Prerequisites

Install the following:

- Git
- Node.js and npm
- Python 3.11
- Docker Desktop

Docker Desktop is used to run the local PostgreSQL database through the repository's Docker Compose configuration.

### 10.2 Clone the Repository

```bash
git clone https://github.com/AILinkStudio/collective-board.git
cd collective-board
```

### 10.3 Start the Frontend

Open a terminal in the repository root:

```bash
cd frontend
npm install
npm run dev
```

On Windows PowerShell, if the execution policy prevents `npm` from running, use `npm.cmd`:

```powershell
npm.cmd install
npm.cmd run dev
```

Vite will display the local development URL, usually:

`http://localhost:5173`

Open that address in your browser.

To create a production build:

```bash
npm run build
```

On Windows PowerShell, use `npm.cmd run build` if necessary.

### 10.4 Start the Backend

Open a separate terminal in the repository root.

#### Step 1: Start PostgreSQL

Make sure Docker Desktop is running.

```bash
cd backend
docker compose up -d db
```

#### Step 2: Create a Python Virtual Environment

**Windows PowerShell:**

```powershell
cd backend
py -3.11 -m venv .venv
.\.venv\Scripts\Activate.ps1
```

**macOS and Linux:**

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
```

#### Step 3: Install Dependencies

```bash
pip install -r requirements-dev.txt
```

#### Step 4: Configure Environment Variables

**Windows PowerShell:**

```powershell
copy .env.example .env
```

**macOS and Linux:**

```bash
cp .env.example .env
```

Adjust the values in `.env` only when necessary. The default local database configuration should match the Docker Compose configuration.

#### Step 5: Run Database Migrations

```bash
alembic upgrade head
```

#### Step 6: Seed Sample Tasks (Optional)

```bash
python -m app.seed
```

#### Step 7: Start the Development Server

```bash
uvicorn app.main:app --reload --port 8000
```

The backend should now be available at:

| Resource | URL |
|---|---|
| API root | http://127.0.0.1:8000/ |
| Health check | http://127.0.0.1:8000/api/health |
| Interactive API documentation | http://127.0.0.1:8000/docs |

Keep the backend terminal open while using the server. Press `Ctrl+C` to stop it.

For additional backend information, see [backend/README.md](backend/README.md).

### 10.5 Environment Configuration

The repository contains example environment files.

**Frontend: `frontend/.env.example`**

```text
VITE_API_BASE_URL=http://localhost:8000
```

**Backend: `backend/.env.example`**

Contains the default local PostgreSQL connection URL matching the Docker Compose configuration.

For local development, copy the example files to `.env` and adjust their values only when necessary.

Production environment variables are configured through the hosting platforms' dashboards.

**Important:**

- Never commit real `.env` files.
- Never expose database credentials or secrets.
- The root `.gitignore` excludes environment files while allowing `.env.example` files to be committed.

### 10.6 Development Notes

- Run the frontend and backend in separate terminals.
- Install dependencies separately for each part of the project.
- Do not commit `node_modules`, `dist`, `.venv`, or real environment files.
- The frontend communicates with the backend through `frontend/src/features/tasks/api.ts`.
- Set `VITE_API_BASE_URL` to the appropriate backend URL.
- The live task board retrieves and persists data through the backend API rather than relying on temporary mock data.

## 11. Additional Documentation

The repository includes dedicated documentation for different parts of the application.

| Document | Description |
|---|---|
| [Backend README](backend/README.md) | Backend setup, configuration, and development instructions |
| [API Documentation](backend/API_DOCS.md) | API endpoints, request/response examples, and validation |
| [Testing Guide](TESTING.md) | Automated testing and manual testing procedures |
| [Database Schema](backend/schema.sql) | Database schema reference |

## 12. Future Improvements

The current application focuses on its core task management functionality.

Potential areas for future development include:

- User authentication and individual accounts.
- Role-based access control.
- Customizable team members and assignments.
- Drag-and-drop task management.
- Real-time task updates.
- Notifications and activity history.
- Enhanced filtering and search.
- Improved mobile responsiveness.

These are potential future enhancements and are not part of the current implementation.

---

## About AILinkStudio

CollectiveBoard is one of the collaborative development projects delivered by **AILinkStudio**.

We believe in building practical software, solving real problems, and continuously improving through teamwork and hands-on development.

**AILinkStudio — Building ideas into solutions.**
