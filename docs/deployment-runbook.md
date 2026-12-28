# AttendTrack deployment runbook

## Local multi-container deployment

Requirements: Docker Engine and the Docker Compose plugin.

From the repository root:

```bash
docker compose config
docker compose up --build -d
docker compose ps
docker compose logs --tail=100 attendance-app
docker compose logs --tail=100 db
```

Open the web app at `http://localhost:3000` and health endpoint at `http://localhost:3000/api/health`.

Compose starts the AttendTrack app and PostgreSQL 16. The app waits for the PostgreSQL health check. Both services share the user-defined bridge network `attendance-net`. Database files persist in the named volume `attendance_db_data`.

Stop the services while preserving data:

```bash
docker compose down
```

Remove the database volume only when you intend to erase stored attendance data:

```bash
docker compose down -v
```

## Local development

Start PostgreSQL 16 and create a database/user. Copy `.env.example` to `.env`, set `DATABASE_URL`, then run:

```bash
npm install
npm test
npm start
```

Do not commit `.env` or credentials.

## Docker Hub publishing

1. Create a Docker Hub access token with repository write permission.
2. In GitHub repository Settings → Secrets and variables → Actions, add:
   - `DOCKERHUB_USERNAME`: your Docker Hub username.
   - `DOCKERHUB_TOKEN`: your Docker Hub access token (not your account password).
3. Create and push a version tag such as `v1.0.0`, or trigger the publishing workflow manually.
4. Confirm that both `latest` and the version tag are visible in the Docker Hub repository.

The publishing workflow is configured. A registry push is not complete until credentials are supplied and a successful push is verified.

## Security notes

The Compose credentials are demonstration-only. Change them before any shared/public deployment. The demo app does not implement authentication or role-based access, so do not expose it publicly or store real student personal data.
