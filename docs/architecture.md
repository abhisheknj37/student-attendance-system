# DevOps Architecture - AttendTrack

## 1. Application overview
AttendTrack is a student attendance management application. A browser interface built with HTML, CSS and JavaScript communicates with a Node.js 24 / Express 5 REST API. PostgreSQL 16 stores class, student and attendance records.

## 2. Main components
- **Frontend:** Static browser UI served by Express. It supports class/student registration, attendance marking, date filtering and class filtering of attendance history.
- **Backend:** Node.js 24 and Express 5. The API provides health, class, student and attendance endpoints, with input validation.
- **Database:** PostgreSQL 16. Relational tables use primary keys, foreign keys, unique constraints and attendance status validation.
- **Version control:** Git feature branches and GitHub pull requests isolate work and enable peer review.
- **Continuous integration:** GitHub Actions installs dependencies, runs PostgreSQL-backed API tests, validates Compose, builds the Docker image, starts the app/database and checks application health.
- **Container runtime:** Docker Compose runs the app and database as separate services.

## 3. Architecture diagram
```mermaid
flowchart LR
  User[Student / Faculty] --> Browser[Browser UI]
  Browser -->|HTTP / JSON| API[Node.js 24 + Express 5]
  API -->|Parameterized SQL| DB[(PostgreSQL 16)]
  DB --> Volume[(attendance_db_data)]
  Dev[Team members] --> Git[Git branches]
  Git --> PR[Pull requests]
  PR --> CI[GitHub Actions]
  CI --> Tests[PostgreSQL API tests]
  CI --> Image[Docker image]
  Image --> Compose[Docker Compose]
  Compose --> API
```

## 4. Container and network design
Docker Compose defines two services:
- `attendance-app`: the AttendTrack UI and REST API, exposed on port 3000.
- `db`: PostgreSQL 16, available internally to the app.

Both services attach to the user-defined bridge network `attendance-net`. Database files persist in the named volume `attendance_db_data`. The app waits for the database health check. Both services have health checks.

## 5. DevOps lifecycle
1. **Plan:** define use cases, project milestones, ownership and risks.
2. **Code:** work in isolated Git branches with descriptive commits.
3. **Build:** install application dependencies and build the container image.
4. **Test:** run automated API integration tests against PostgreSQL.
5. **Release:** open pull requests, conduct peer review and merge approved work.
6. **Deploy:** run the app and database with Docker Compose.
7. **Operate:** inspect service status, logs, database persistence and API responses.
8. **Monitor:** use API/database health checks and GitHub Actions outcomes.

## 6. Collaboration model
Abhishek and Adarsh use individual GitHub accounts. Each member creates focused feature branches, pushes meaningful commits and opens pull requests. The other member is expected to review the code and leave a genuine review comment. CI results are checked before merging. The class-filter PR was integrated into the development branch after CI passed. PR #5 is the clean integration of the validated PostgreSQL application into `main`, with CI passing; verify the review and merge status in GitHub.

## 7. Evaluation evidence
Capture genuine evidence of repository branches and commits, the PR #5 peer review, an actual merge-conflict exercise and resolution, CI failure and recovery, Docker image, running containers, Compose services, bridge network and persistent volume. Include local screenshots from the team environment in the final report. Do not substitute placeholder images for actual command output.
