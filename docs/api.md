# AttendTrack API reference

Base URL (local): `http://localhost:3000`

All request and response bodies use JSON. The API currently has no authentication layer; run it only in a trusted development/demo environment.

## Health

### `GET /api/health`

Returns `200` with `{"status":"ok"}` when the database responds to a simple query.

## Classes

### `GET /api/classes`

Returns `{"classes":[...]}`, ordered by class code.

### `POST /api/classes`

Request:
```json
{"code":"CS-101","name":"Computer Science","instructor":"Faculty name"}
```

Creates a class and returns `201` with `{"class":{...}}`. Class codes are normalized to uppercase. Missing code/name returns `400`; duplicate class code returns `409`.

## Students

### `GET /api/students`

Returns `{"students":[...]}` with the associated class code.

### `POST /api/students`

Request:
```json
{"roll_number":"CS-101-01","name":"Asha Rao","email":"asha@example.com","class_id":1}
```

Creates a student and returns `201` with `{"student":{...}}`. Email is optional. Invalid required fields or email return `400`; missing class returns `404`; duplicate roll number within the same class returns `409`.

## Attendance

### `POST /api/attendance`

Request:
```json
{"student_id":1,"date":"2026-12-28","status":"present"}
```

Allowed status values: `present`, `absent`, or `late`. Date must be a real calendar date in `YYYY-MM-DD` format. A repeated student/date pair updates the existing status rather than creating a duplicate. Success returns `201` with `{"saved":true}`. Invalid input returns `400`; unknown student returns `404`.

### `GET /api/attendance`

Returns `{"attendance":[...]}` with student name, roll number, class code, date and status. Optional filters:
- `?date=2026-12-28`
- `?student_id=1`
- Both filters can be combined.

Invalid date or student ID filters return `400`.

## Example using curl

```bash
curl http://localhost:3000/api/health
curl http://localhost:3000/api/classes
curl "http://localhost:3000/api/attendance?date=2026-12-28"
```

## Known limitations

This is a learning/demo application. Authentication, role-based access, pagination, rate limiting, production database backups and deployment hardening are not implemented. Do not store real student personal data in a publicly exposed instance.
