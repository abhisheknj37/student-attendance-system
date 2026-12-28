# AttendTrack — Student Attendance System

Foundations of DevOps (24BECSE533), Semester V.

## Team
- Abhishek N J
- Adarsh B H

## Application
AttendTrack is a browser-based student attendance system built with Node.js, Express and PostgreSQL. It supports class and student registration, attendance marking, attendance history and filtering.

## Technology stack
- Node.js 24 and Express 5
- PostgreSQL 16
- HTML, CSS and browser JavaScript
- Node.js built-in test runner
- GitHub Actions
- Docker and Docker Compose

## Run the application with Docker Compose
Install Docker Engine and the Docker Compose plugin, then run:

```bash
docker compose up --build -d
docker compose ps
docker compose logs -f attendance-app
```

Open http://localhost:3000. Health check: http://localhost:3000/api/health

Compose starts two services:
- `attendance-app`: AttendTrack web app and REST API.
- `db`: PostgreSQL 16 database.

PostgreSQL data is persisted in the named `attendance_db_data` volume. Both services use the user-defined `attendance-net` bridge network.

Stop the services with `docker compose down`. This preserves the database volume. Use `docker compose down -v` only when you intend to delete the stored database.

## Run locally
Start PostgreSQL first and create a database/user matching the connection string. Copy `.env.example` to `.env`, then set `DATABASE_URL` to your local PostgreSQL connection.

```bash
npm install
npm test
npm start
```

Open http://localhost:3000. Do not commit `.env` or passwords.

## API documentation
See [docs/api.md](docs/api.md) for endpoint details and examples.

## CI/CD
GitHub Actions runs on pushes to `main` and feature branches, and on pull requests targeting `main`. It starts a PostgreSQL service, installs dependencies, runs the automated API tests and builds the Docker image.

Docker Hub publishing is configured in `.github/workflows/docker-publish.yml`. Add `DOCKERHUB_USERNAME` and `DOCKERHUB_TOKEN` as GitHub Actions repository secrets before running the publishing workflow.

## Team workflow
1. Create a focused feature branch.
2. Make meaningful code changes and commits using your own GitHub account.
3. Run tests and verify the application.
4. Open a pull request with a clear summary.
5. Ask the other team member to review it and address feedback before merging.

Do not commit secrets, environment files, database data or generated dependencies.
