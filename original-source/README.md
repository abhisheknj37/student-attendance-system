# AttendTrack — Student Attendance System

Full-stack Student Attendance System built with a modern accessible HTML/CSS/JS frontend, Node.js (Express + built-in `node:sqlite`) backend, and Docker Compose configuration.

## Features

- **Daily Attendance Roll Call**: Select any class and date, mark students as **Present**, **Late**, or **Absent** with optional remarks, use quick bulk actions (*Mark All Present* / *Mark All Absent*), and view live session counts.
- **Class & Student Management**: Full CRUD for classes and enrolled students with search/filtering and cascade deletion.
- **Analytics & Low-Attendance Alerts**: Automatic attendance percentage calculation per student and class, `< 75%` low-attendance watchlist, session history navigation, and CSV report export.
- **DevOps Ready**: Includes a multi-layer `Dockerfile` (`node:24-alpine`, non-root user, healthcheck) and `docker-compose.yml` with persistent SQLite volume storage.

## Running Locally

Requires **Node.js 24+** (uses built-in `node:sqlite`).

```bash
npm install
npm start
```

Open `http://localhost:3000` in your browser. Sample classes, students, and recent attendance sessions are automatically seeded on first run when the database is empty.

## Running Tests

```bash
npm test
```

## Running with Docker Compose

```bash
docker compose up --build -d
```

Stop containers while preserving the SQLite volume:

```bash
docker compose down
```

## API Endpoints

| Method | Path | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service and database health check |
| `GET` | `/api/classes` | List classes with student & attendance stats |
| `POST` | `/api/classes` | Create a class |
| `PUT` | `/api/classes/:id` | Update a class |
| `DELETE` | `/api/classes/:id` | Delete a class and its records |
| `GET` | `/api/students` | List students (supports `classId` and `q`) |
| `POST` | `/api/students` | Enroll a student |
| `PUT` | `/api/students/:id` | Update a student |
| `DELETE` | `/api/students/:id` | Remove a student |
| `GET` | `/api/attendance` | Get roster & statuses for `classId` and `date` |
| `POST` | `/api/attendance/bulk` | Save/upsert daily attendance records |
| `GET` | `/api/attendance/summary` | Cumulative stats & `<75%` watchlist |
| `GET` | `/api/attendance/history` | Recent attendance sessions by date |
| `GET` | `/api/attendance/export` | Download CSV attendance report |
