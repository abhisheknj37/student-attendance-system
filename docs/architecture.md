# DevOps Architecture — AttendTrack

## Project overview
AttendTrack is a web-based Student Attendance System. The submitted application archive describes a Node.js and Express backend, a browser-based HTML/CSS/JavaScript frontend, and SQLite persistence.

## Main components
- Frontend: Browser UI served as static assets by Express.
- Backend: Node.js with Express REST endpoints for classes, students, attendance, summaries, and CSV export.
- Database: SQLite database file stored in a persistent data directory.
- Version control: Git and GitHub branches/pull requests.
- CI: GitHub Actions checks source changes on pushes and pull requests.
- Container runtime: Docker image, with Docker Compose used for local deployment.

## DevOps lifecycle
1. Plan: Identify attendance workflows and split tasks between team members.
2. Code: Implement UI, REST endpoints, and database operations in feature branches.
3. Build: Install Node dependencies and build the Docker image.
4. Test: Run automated API tests using Node's built-in test runner.
5. Release: Review and merge pull requests into main.
6. Deploy: Run the app through Docker Compose.
7. Operate: Monitor container health and application logs.
8. Monitor: Use the /api/health endpoint and CI run results as feedback.

## Collaboration and feedback
Abhishek N J and Adarsh B H work on separate, focused branches. Each pull request should explain its change and be reviewed by the other team member before merge. CI feedback is used to fix failing builds before merging.

## Architecture flow
```mermaid
flowchart LR
  Dev[Abhishek / Adarsh] --> Branch[Git feature branch]
  Branch --> PR[GitHub Pull Request]
  PR --> CI[GitHub Actions]
  CI --> Test[Automated tests]
  Test --> Review[Review and merge]
  Review --> Image[Docker image]
  Image --> Compose[Docker Compose]
  Compose --> App[Express web application]
  App --> DB[(SQLite persistent volume)]
  App --> Health[Health endpoint]
```

## Evidence to include in the report
Capture repository branches and commits, pull request review, successful and intentionally failed CI runs, Docker image listing, running containers, and Docker Compose startup. Do not claim a check passed until its GitHub Actions run is successful.