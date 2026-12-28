# Deployment runbook

## Local Docker Compose
1. Install Docker Engine and the Docker Compose plugin.
2. From the repository root run `docker compose config` to validate the YAML.
3. Run `docker compose up --build -d`.
4. Check `docker compose ps` and `docker compose logs --tail=100 attendance-app`.
5. Open `http://localhost:3000` and check `http://localhost:3000/api/health`.
6. Stop with `docker compose down`. Keep the named `attendance_data` volume when persistence is required; use `docker compose down -v` only when intentionally deleting local database data.

## Docker Hub publication
Create a Docker Hub access token with repository write permission. In GitHub repository Settings > Secrets and variables > Actions, add:
- `DOCKERHUB_USERNAME`: Docker Hub username.
- `DOCKERHUB_TOKEN`: Docker Hub access token (not the account password).

Create and push a version tag such as `v1.0.0`. The `Publish Docker image` workflow then builds and pushes both `latest` and the version tag.

## Current limits
Image publication cannot succeed until both Actions secrets are configured. The current application uses SQLite, a file-based database persisted in a Docker volume; it is not a separate database container. The Compose network is user-defined bridge networking for the app container and attached clients.