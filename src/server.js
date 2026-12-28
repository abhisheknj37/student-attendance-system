import express from 'express';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { initDatabase } from './db.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function isValidDate(value) {
  if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(value)) return false;
  const parsed = new Date(value + 'T00:00:00.000Z');
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export function createApp({ dbPath = ':memory:' } = {}) {
  const db = initDatabase(dbPath);
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    db.prepare('SELECT 1').get();
    res.json({ status: 'ok' });
  });

  app.get('/api/classes', (_req, res) => {
    res.json({ classes: db.prepare('SELECT * FROM classes ORDER BY code').all() });
  });

  app.post('/api/classes', (req, res) => {
    const code = String(req.body?.code ?? '').trim().toUpperCase();
    const name = String(req.body?.name ?? '').trim();
    const instructor = String(req.body?.instructor ?? '').trim();
    if (!code || !name) return res.status(400).json({ error: 'Class code and name are required.' });
    try {
      const result = db.prepare('INSERT INTO classes (code, name, instructor) VALUES (?, ?, ?)').run(code, name, instructor);
      return res.status(201).json({ class: db.prepare('SELECT * FROM classes WHERE id = ?').get(result.lastInsertRowid) });
    } catch (error) {
      if (error.message.includes('UNIQUE')) return res.status(409).json({ error: 'Class code already exists.' });
      throw error;
    }
  });

  app.get('/api/students', (_req, res) => {
    const students = db.prepare(`
      SELECT s.*, c.code AS class_code
      FROM students s JOIN classes c ON c.id = s.class_id
      ORDER BY c.code, s.roll_number
    `).all();
    res.json({ students });
  });

  app.post('/api/students', (req, res) => {
    const roll = String(req.body?.roll_number ?? '').trim().toUpperCase();
    const name = String(req.body?.name ?? '').trim();
    const email = String(req.body?.email ?? '').trim().toLowerCase();
    const classId = Number(req.body?.class_id);
    if (!roll || !name || !Number.isInteger(classId) || classId <= 0) {
      return res.status(400).json({ error: 'Roll number, name and valid class_id are required.' });
    }
    if (email && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Invalid email address.' });
    }
    if (!db.prepare('SELECT id FROM classes WHERE id = ?').get(classId)) {
      return res.status(404).json({ error: 'Class not found.' });
    }
    try {
      const result = db.prepare('INSERT INTO students (roll_number, name, email, class_id) VALUES (?, ?, ?, ?)').run(roll, name, email, classId);
      return res.status(201).json({ student: db.prepare('SELECT * FROM students WHERE id = ?').get(result.lastInsertRowid) });
    } catch (error) {
      if (error.message.includes('UNIQUE')) return res.status(409).json({ error: 'Roll number already exists in this class.' });
      throw error;
    }
  });

  app.get('/api/attendance', (req, res) => {
    const filters = [];
    const params = [];
    if (req.query.date !== undefined) {
      const date = String(req.query.date);
      if (!isValidDate(date)) return res.status(400).json({ error: 'Date must be a valid YYYY-MM-DD date.' });
      filters.push('a.date = ?');
      params.push(date);
    }
    if (req.query.student_id !== undefined) {
      const studentId = Number(req.query.student_id);
      if (!Number.isInteger(studentId) || studentId <= 0) {
        return res.status(400).json({ error: 'student_id must be a positive integer.' });
      }
      filters.push('a.student_id = ?');
      params.push(studentId);
    }
    const where = filters.length ? 'WHERE ' + filters.join(' AND ') : '';
    const attendance = db.prepare(`
      SELECT a.id, a.student_id, s.roll_number, s.name AS student_name,
             c.code AS class_code, a.date, a.status
      FROM attendance a
      JOIN students s ON s.id = a.student_id
      JOIN classes c ON c.id = s.class_id
      ${where}
      ORDER BY a.date DESC, c.code, s.roll_number
    `).all(...params);
    res.json({ attendance });
  });

  app.post('/api/attendance', (req, res) => {
    const studentId = Number(req.body?.student_id);
    const date = String(req.body?.date ?? '');
    const status = String(req.body?.status ?? '').toLowerCase();
    if (!Number.isInteger(studentId) || studentId <= 0 || !isValidDate(date) || !['present', 'absent', 'late'].includes(status)) {
      return res.status(400).json({ error: 'Valid student_id, date and attendance status are required.' });
    }
    if (!db.prepare('SELECT id FROM students WHERE id = ?').get(studentId)) {
      return res.status(404).json({ error: 'Student not found.' });
    }
    db.prepare(`INSERT INTO attendance (student_id, date, status) VALUES (?, ?, ?)
      ON CONFLICT(student_id, date) DO UPDATE SET status = excluded.status`).run(studentId, date, status);
    res.status(201).json({ saved: true });
  });

  app.use('/api', (_req, res) => res.status(404).json({ error: 'API endpoint not found.' }));
  app.use(express.static(resolve(root, 'public')));
  app.use((error, _req, res, _next) => {
    console.error(error);
    res.status(500).json({ error: 'Internal server error.' });
  });
  app.locals.db = db;
  return app;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const app = createApp();
  const port = Number(process.env.PORT || 3000);
  const server = app.listen(port, '0.0.0.0', () => console.log(`AttendTrack running on port ${port}`));
  const stop = () => server.close(() => { app.locals.db.close(); process.exit(0); });
  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
}
