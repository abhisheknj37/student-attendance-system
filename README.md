# AttendTrack - Student Attendance System

**Course:** Foundations of DevOps (24BECSE533), Semester V  
**Team:** Abhishek N J and Adarsh B H

## Overview
AttendTrack is a browser-based student attendance management application. The HTML/CSS/JavaScript interface is served by an Express application. The REST API manages classes, students and attendance records stored in PostgreSQL.

## Technology stack
- Node.js 24 and Express 5
- PostgreSQL 16
- HTML, CSS and browser JavaScript
- Node.js built-in test runner
- Git and GitHub pull requests
- GitHub Actions CI
- Docker and Docker Compose
- GitHub Container Registry (GHCR) publishing workflow

## Run with Docker Compose

Install Docker Engine and the Docker Compose plugin. From the project root:

```bash
docker compose up --build -d
docker compose ps
docker compose logs -f attendance-app
```

Open `http://localhost:3000`. Check health at `http://localhost:3000/api/health`.

Compose runs `attendance-app` and `db` (PostgreSQL 16). Both are connected to the user-defined bridge network `attendance-net`. PostgreSQL data is stored in the named volume `attendance_db_data`.

Stop the services with `docker compose down`. This preserves database data. Use `docker compose down -v` only when intentionally deleting the volume.

## Run locally

Start PostgreSQL, copy `.env.example` to `.env`, and configure `DATABASE_URL`.

```bash
npm install
npm test
npm start
```

Do not commit `.env` or credentials.

## API
See [docs/api.md](docs/api.md) for endpoint details. The attendance history endpoint supports date, student ID and class ID filters.

## CI/CD
The **Student Attendance CI** workflow runs automated PostgreSQL-backed API tests, validates Docker Compose, builds a Docker image, starts the Compose stack, and checks the health endpoint. Pushes to `main` and `feature/**` branches trigger CI; pull requests targeting `main` also trigger it.

The **Publish container image** workflow is configured to publish to GHCR on pushes to `main`, on a `v*` version tag, or manual dispatch from the `main` branch. Verify the workflow run and package before claiming publication complete. See [docs/deployment-runbook.md](docs/deployment-runbook.md). Registry publication is only complete after the workflow succeeds and the package is visible.

## Team workflow
1. Create a focused feature branch.
2. Commit meaningful changes using your own GitHub account.
3. Run the application and tests.
4. Open a pull request with a clear description.
5. Request a review from the other member, address feedback, and merge after approval and green CI.

See [docs/team-workflow.md](docs/team-workflow.md) and [docs/evidence-checklist.md](docs/evidence-checklist.md).

Never commit passwords, tokens, environment files, local database files or generated dependencies.
