# AttendTrack test plan

## Scope
Validate the health endpoint, class creation, student creation, validation errors, and attendance status checks.

## Automated checks
| Test | Expected result |
|---|---|
| GET /api/health | HTTP 200 and status `ok` |
| POST /api/classes with valid code/name | HTTP 201 |
| Duplicate class code | HTTP 409 |
| POST /api/students for an existing class | HTTP 201 |
| Student with a missing class | HTTP 404 |
| Empty class code or name | HTTP 400 |
| Attendance status outside present/absent/late | HTTP 400 |

## Manual acceptance checks
1. Open the web dashboard and create a class.
2. Add a student to that class.
3. Verify the student appears in the student list.
4. Submit attendance records and verify the saved result.
5. Restart the Compose service and verify the SQLite file remains in the named volume.

## Run
Use `npm test` from the repository root. GitHub Actions runs the same test command on pushes and pull requests.