# Original source import

The submitted `student-attendance-system.zip` is preserved at `.source-archive/student-attendance-system.zip`.

## Import process
1. Open the repository's Actions tab.
2. Select **Import original AttendTrack source**.
3. Choose the `feature/original-source-import` branch and click **Run workflow**.
4. The workflow extracts the exact submitted files to the repository root, adds the required user-defined Docker bridge network to Compose, and commits the resulting changes to the import branch.
5. Review the resulting diff and run the Student Attendance CI workflow before merging the import PR.

The workflow deliberately does not merge into `main`. The source archive stays in the repository for traceability.

## Original archive contents
- `public/index.html`, `public/styles.css`, `public/app.js`
- `src/db.js`, `src/server.js`
- `src/routes/classes.js`, `src/routes/students.js`, `src/routes/attendance.js`
- `tests/api.test.js`
- `package.json`, `package-lock.json`, `Dockerfile`, `docker-compose.yml`, `.gitignore`, `.dockerignore`, `README.md`
