# AttendTrack — Student Attendance System

Foundations of DevOps (24BECSE533), Semester V.

## Team
- Abhishek N J
- Adarsh B H

## Application
This repository currently contains an initial AttendTrack starter implementation using Node.js, Express, SQLite, and a browser-based HTML interface. It includes basic class and student registration plus attendance entry endpoints.

The uploaded ZIP contains a richer version of the application. This starter implementation is not a byte-for-byte copy of that archive; the full original UI and API routes still need to be transferred and reconciled before calling the upload complete.

## DevOps objectives
- Git collaboration through feature branches and pull requests.
- GitHub Actions build and automated tests.
- Docker containerization and Docker Compose.
- Persistent SQLite data volume and a user-defined bridge network.
- Docker image publication to a registry (pending registry credentials and verification).

## Requirements
- Node.js 24 (uses the built-in `node:sqlite` module).
- npm.
- Docker Engine and Docker Compose for container execution.

## Run locally
```bash
npm install
npm test
npm start
```

Open http://localhost:3000.

## Run with Docker Compose
```bash
docker compose up --build
```

Open http://localhost:3000. The SQLite database persists in the `attendance_data` named volume.

## Team workflow
1. Create a focused feature branch.
2. Make meaningful code changes and commits.
3. Run tests locally.
4. Open a pull request to `main`.
5. Have the other team member review it and address feedback before merging.

Do not commit secrets, environment files, local databases, or generated dependencies.
