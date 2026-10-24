# CollectiveBoard — Remote Tech Collective Trial Project

## 1. Project Overview

**CollectiveBoard** is a small task-management web application being developed by the Remote Tech Collective as its first collaborative trial project.

The application will allow users to create tasks, assign them to team members, update their status, and track progress through a simple task board.

**Trial duration:** Maximum 3 days  
**Team size:** 5 members  
**Project stage:** Trial / prototype

This is a small, time-limited project. Our objective is to build a working application while testing how effectively we can collaborate as a remote team.

## 2. Why Are We Building This?

The Remote Tech Collective aims to bring independent technology professionals together to deliver client projects and develop our own digital products.

Before taking on actual client work or committing to larger internal products, we need to understand how we work together in practice.

This trial will help us experience and evaluate:

- How we divide responsibilities and coordinate dependent tasks.
- How we communicate questions, blockers, and progress.
- How we use Git and GitHub for collaborative development.
- How we review each other's work and handle feedback.
- How we troubleshoot integration problems.
- How reliably we deliver what we commit to.
- How we can improve our workflow as a team.

The goal is not to prove that we are perfect developers. The goal is to learn, collaborate, and deliver something useful together.

## 3. What Are We Building?

We are building a simple task board with four status columns:

- **Todo** — Work that has not started.
- **In Progress** — Work currently being done.
- **In Review** — Work awaiting review or verification.
- **Done** — Completed work.

Each task will contain a title, an optional description, an assignee, a status, and relevant timestamps.

### Core Features

**A. View tasks**

Users can view existing tasks organized by their current status.

**B. Create tasks**

Users can create a task by providing a title, an optional description, an assignee, and a status. The title is required.

**C. Assign tasks**

Users can assign tasks to one of the five trial team members:

- Usman
- Minh
- Bangkit
- Faid
- Pratik

**D. Update tasks**

Users can change a task's status and assignee and edit its description.

**E. Delete tasks**

Users can remove a task.

**F. Persist task data**

Task data should remain available after the application is refreshed, rather than existing only temporarily in the browser.

## 4. Expected User Workflow

The core workflow should be straightforward:

1. Open the application.
2. View the existing tasks.
3. Create a new task.
4. Assign it to a team member.
5. Update the task as work progresses.
6. Move it through the status columns.
7. Refresh the application and verify that the data remains available.
8. Delete a task when required.

We should prioritize a working end-to-end workflow over visual polish or unnecessary features.

## 5. What Is Outside the Scope?

To keep the project achievable within three days, we will not intentionally build:

- User registration or authentication.
- Payments or subscriptions.
- Real-time collaborative editing.
- Chat or notification systems.
- AI features.
- A mobile application.
- Complex permissions or administration.
- Elaborate animations or advanced UI features.

Any additional feature should be discussed by the team and accepted only if it does not threaten the core deliverables.

## 6. Technology Stack and Architecture

**Status: To be decided collectively before implementation.**

The team will agree on:

- Frontend framework and technologies.
- Backend framework and API structure.
- Database and data-access approach.
- Overall project structure.
- Hosting and deployment approach.

The stack should be practical for a three-day trial, familiar enough for the team to work efficiently, and simple enough to avoid unnecessary setup.

Once the decisions are finalized, we will update this section of the README.

## 7. Expected Technical Components

The application is expected to contain the following logical components:

**Frontend:** Displays the task board, task cards, and task creation/editing interface.

**Backend:** Handles task creation, retrieval, updates, deletion, and basic validation.

**Database:** Stores task information so that changes persist.

**API:** Connects the frontend to the backend using the agreed request and response formats.

**Deployment:** Makes the working application accessible through a public URL, provided the chosen architecture and hosting setup support this within the trial.

The exact implementation and folder structure will depend on our agreed technology stack.

## 8. How We Will Collaborate

GitHub will be our central place for managing project work.

We will follow this workflow:

1. Review the assigned GitHub Issue and its acceptance criteria.
2. Clarify requirements and dependencies before implementation.
3. Create a separate branch for the assigned work.
4. Make changes and commit them with meaningful messages.
5. Open a Pull Request when the work is ready for review.
6. Obtain at least one review before merging, following our agreed workflow.
7. Address requested changes and merge the completed work.
8. Update the relevant Issue and Project Board.

We will use GitHub Issues for task-specific questions and progress, Pull Requests for code reviews, and Discussions for broader project conversations and decisions.

WhatsApp may be used for convenient team coordination, but important technical decisions must be recorded in GitHub so everyone can find them later.

## 9. Initial Work Allocation

The initial assignments are tracked in the repository's GitHub Issues:

- **Usman:** Project setup, deployment, and final documentation/demo.
- **Minh:** Database schema and backend API.
- **Bangkit:** Task board interface and task creation/editing interface.
- **Pratik:** Frontend/backend integration.
- **Faid:** Integration testing and quality assurance.

These allocations are specific to this trial and may be adjusted by agreement if needed.

Although each Issue has a primary owner, the project is a shared responsibility. Members should communicate dependencies, review one another's work, and help resolve blockers.

## 10. Definition of Success

At the end of the trial, we aim to have:

- A working task-management application.
- The ability to create, view, assign, update, and delete tasks.
- Status changes that are reflected correctly.
- Task data that persists after refreshing the application.
- Basic validation and error handling.
- Completed and reviewed work integrated into the main branch.
- Clear instructions for running the project locally.
- A deployed application with a public URL, if achievable within the agreed setup.
- A short team demonstration.
- A retrospective identifying what worked, what did not, and what we should improve.

We will prioritize the core functionality if time becomes limited. We should not compromise the trial's purpose merely to claim that every optional detail has been implemented.

## 11. Final Review and Learning

After the three-day trial, the team will review both the application and the collaboration process.

We will discuss:

- What went well.
- What caused delays or confusion.
- Whether task ownership and communication were effective.
- How well our technologies and workflow suited the project.
- What each member learned.
- What we should change before taking on a real client project or developing our own product.

The experience will inform the next steps in forming the Remote Tech Collective, including our working rules, decision-making process, and team constitution.

## Our Guiding Principle

**Build something small. Work together. Deliver what we can. Learn from the experience. Improve as a team.**
