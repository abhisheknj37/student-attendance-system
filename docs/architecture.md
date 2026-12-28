# DevOps Architecture — AttendTrack

## 1. Application overview
AttendTrack is a student attendance management application. A browser-based HTML, CSS and JavaScript interface sends JSON requests to a Node.js and Express REST API. PostgreSQL stores class, student and attendance data.

## 2. Components
- **Frontend:** Static browser interface served by Express. It supports class registration, student registration, attendance marking and date-filtered attendance history.
- **Backend:** Node.js 24 and Express 5. Routes validate request data and provide REST endpoints for health, classes, students and attendance.
- **Database:** PostgreSQL 16. Relational tables use primary keys, foreign keys, unique constraints and attendance status checks.
- **Version control:** Git branches and GitHub pull requests support change isolation and review.
- **CI:** GitHub Actions installs dependencies, runs integration tests against PostgreSQL, and builds the Docker image.
- **Container runtime:** Docker Compose runs the app and database as separate services.

## 3. Architecture diagram
```mermaid
flowchart LR
  User[Student / Faculty] --> Browser[Browser UI]
  Browser -->|HTTP / JSON| API[Node.js + Express API]
  API -->|SQL| DB[(PostgreSQL 16)]
  DB --> Volume[(attendance_db_data volume)]
  Dev[Team members] --> Branch[Git feature branches]
  Branch --> PR[Pull request]
  PR --> CI[GitHub Actions]
  CI --> Test[PostgreSQL integration tests]
  CI --> Image[Docker image build]
  Image --> Compose[Docker Compose]
  Compose --> API
```

## 4. Container and network design
Docker Compose defines two services:
- `attendance-app`: the AttendTrack web application, exposed on port 3000.
- `db`: PostgreSQL 16, available to the app on the internal Compose network.

Both services attach to the user-defined bridge network `attendance-net`. The app waits for the database health check before starting. Database files persist in the named volume `attendance_db_data`. The app and database each have health checks.

## 5. DevOps lifecycle
1. **Plan:** define attendance use cases, delivery tasks and team responsibilities.
2. **Code:** implement features in Git branches with descriptive commits.
3. **Build:** install dependencies and construct the container image.
4. **Test:** run automated API integration tests against PostgreSQL.
5. **Release:** review pull requests and merge approved changes into the stable branch.
6. **Deploy:** run the web app and database with Docker Compose.
7. **Operate:** inspect service status, logs, database persistence and application responses.
8. **Monitor:** use the API health endpoint, database health check and GitHub Actions results to detect failures.

## 6. Collaboration and feedback
Each team member should work on a focused branch and open a pull request. The other member reviews the proposed change. CI runs on pushes and pull requests, providing build and test feedback before integration. Review comments and CI failures are resolved before merging.

## 7. Evidence for evaluation
Capture the actual GitHub repository, branch list, meaningful commit history, pull-request review, merge-conflict creation and resolution, CI failure and recovery, Docker image, running containers, Compose services, network and volume. Include real screenshots from GitHub and the local Docker environment in the report.
