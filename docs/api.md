# AttendTrack API reference

Base URL: `http://localhost:3000`. All request and response bodies use JSON. The demo application currently has no authentication layer; run it only in a trusted development environment.

## Health
### `GET /api/health`
Returns `200` with `{"status":"ok"}` when PostgreSQL is reachable.

## Classes
### `GET /api/classes`
Returns `{"classes":[...]}`, ordered by class code.

### `POST /api/classes`
Example request:
```json
{"code":"CS-101","name":"Computer Science","instructor":"Faculty name"}
```
Creates a class and returns `201`. Class codes are normalized to uppercase. Invalid required fields return `400`; duplicate class codes return `409`.

## Students
### `GET /api/students`
Returns `{"students":[...]}` including the associated class.

### `POST /api/students`
Example request:
```json
{"roll_number":"CS-101-01","name":"Asha Rao","email":"asha@example.com","class_id":1}
```
Creates a student and returns `201`. Email is optional. Invalid fields return `400`; a missing class returns `404`; a duplicate roll number within a class returns `409`.

## Attendance
### `POST /api/attendance`
Example request:
```json
{"student_id":1,"date":"2026-12-28","status":"present"}
```
Allowed status values are `present`, `absent`, and `late`. Dates must be real calendar dates in `YYYY-MM-DD` format. A repeated student/date pair updates the existing record. Invalid input returns `400`; an unknown student returns `404`.

### `GET /api/attendance`
Returns `{"attendance":[...]}` including student name, roll number, class ID/code, date and status.

Optional query filters can be combined:
- `?date=2026-12-28`
- `?student_id=1`
- `?class_id=1`

Invalid dates or non-positive/non-integer IDs return `400`. Query values are bound as SQL parameters rather than concatenated into SQL.

## Example requests
```bash
curl http://localhost:3000/api/health
curl http://localhost:3000/api/classes
curl "http://localhost:3000/api/attendance?date=2026-12-28&class_id=1"
```

## Known limitations
This is a learning/demo application. Authentication, role-based access, pagination, rate limiting, database backup automation and production hardening are not implemented. Do not store real student personal data in a publicly exposed instance.
