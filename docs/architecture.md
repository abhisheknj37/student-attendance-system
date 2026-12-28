# AttendTrack DevOps Architecture

## Application
AttendTrack is a student attendance management system built with Node.js 24, Express 5, PostgreSQL 16 and a browser-based HTML/CSS/JavaScript interface.

## Components
- Browser UI: class registration, student registration, attendance marking and attendance history.
- Express REST API: validates requests and exposes health, class, student and attendance endpoints.
- PostgreSQL: stores classes, students and attendance using relational keys and constraints.
- GitHub Actions: installs dependencies, runs PostgreSQL-backed integration tests, builds an image and validates the Compose application stack.
- Docker Compose: runs the application and database as separate services.

## Architecture
```mermaid
flowchart LR
  User[Student / Faculty] --> UI[Browser UI]
  UI -->|HTTP JSON| API[Node.js + Express]
  API -->|SQL| DB[(PostgreSQL 16)]
  DB --> VOL[(Persistent volume)]
  Dev[Team] --> Git[Git branches]
  Git --> PR[Pull requests]
  PR --> CI[GitHub Actions]
  CI --> Tests[API integration tests]
  CI --> Image[Docker image build]
  Image --> Compose[Docker Compose]
  Compose --> API
```

## DevOps lifecycle
1. Plan: agree on attendance workflows, responsibilities and milestones.
2. Code: use feature branches and focused commits.
3. Build: install Node.js dependencies and build the container image.
4. Test: execute API integration tests against PostgreSQL.
5. Release: review and merge pull requests.
6. Deploy: start app and database with Docker Compose.
7. Operate: inspect application/database logs and container status.
8. Monitor: check API and database health and GitHub Actions results.

## Container networking and persistence
Docker Compose runs `attendance-app` and `db` on the user-defined bridge network `attendance-net`. PostgreSQL data persists in the named volume `attendance_db_data`. The application waits for the database health check before starting.

## Collaboration and feedback
Each team member should create a focused feature branch and use pull requests. The other member should review the changes and leave a meaningful comment. CI provides automated build and test feedback. Merge only after the required review and checks have completed.
