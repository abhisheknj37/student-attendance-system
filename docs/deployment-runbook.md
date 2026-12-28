# AttendTrack deployment runbook

## Prerequisites
- Docker Engine with the Docker Compose plugin
- Git
- Node.js 24+ for running outside containers

## Validate and run the multi-container application

From the repository root:

```bash
docker compose config
docker compose up --build -d
docker compose ps
docker compose logs --tail=100 attendance-app
docker compose logs --tail=100 db
```

Open `http://localhost:3000`. Confirm the API health endpoint at `http://localhost:3000/api/health`.

Compose runs two services:
- `attendance-app`: Node.js 24 / Express 5 web application and REST API.
- `db`: PostgreSQL 16 database.

Both services use the user-defined bridge network `attendance-net`. The database persists in the named volume `attendance_db_data`. The app waits for the PostgreSQL health check before startup.

## Inspect Docker resources

```bash
docker images
docker ps
docker compose ps
docker network ls
docker network inspect student-attendance-system_attendance-net
docker volume ls
docker volume inspect student-attendance-system_attendance_db_data
```

Compose-generated network/volume names can vary with the project name; inspect `docker network ls` and `docker volume ls` and use the actual names in the inspect commands. Capture genuine terminal screenshots for the report.

## Stop the environment

Stop services and preserve database records:

```bash
docker compose down
```

Delete the database volume only when you intentionally want to erase attendance records:

```bash
docker compose down -v
```

## Run locally without Docker

Start PostgreSQL 16 with the database credentials in `.env.example`, copy that file to `.env`, and configure `DATABASE_URL`.

```bash
npm install
npm test
npm start
```

Do not commit `.env`, credentials, database files, or generated dependencies.

## Publish to GitHub Container Registry

The workflow `.github/workflows/docker-publish.yml` publishes an image to GHCR when code is pushed to `main`, a tag matching `v*` is pushed, or the workflow is manually started from the `main` branch.

1. Merge the reviewed application into `main` to trigger publication automatically, push a version tag such as `git tag v1.0.0 && git push origin v1.0.0`, or manually run the workflow with `main` selected as the branch.
2. Open the repository's Actions tab and confirm the **Publish container image** run succeeds.
3. Open the repository owner's Packages page and verify the package and tag exist.
4. Record the package URL and tag in the report.

The workflow successfully published `ghcr.io/abhisheknj37/student-attendance-system:main` and `:latest` on 28 December 2026. See [successful GHCR publish run](https://github.com/abhisheknj37/student-attendance-system/actions/runs/52315131167). Check the GitHub Packages page for package visibility and access permissions before pulling from another account. It uses the repository's `GITHUB_TOKEN`; no Docker Hub credentials are required.

## Safety and demo limitations

The Compose credentials are demonstration-only. Change them before any shared/public deployment. This learning project does not include authentication or role-based access. Do not expose it publicly or store real student personal data.
