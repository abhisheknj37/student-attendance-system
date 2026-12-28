import express from 'express';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { initDatabase } from './db.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(value + 'T00:00:00.000Z');
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export async function createApp({ databaseUrl } = {}) {
  const pool = await initDatabase(databaseUrl);
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', async (_req, res) => {
    await pool.query('SELECT 1');
    res.json({ status: 'ok' });
  });

  app.get('/api/classes', async (_req, res) => {
    const result = await pool.query('SELECT * FROM classes ORDER BY code');
    res.json({ classes: result.rows });
  });

  app.post('/api/classes', async (req, res) => {
    const code = String(req.body?.code ?? '').trim().toUpperCase();
    const name = String(req.body?.name ?? '').trim();
    const instructor = String(req.body?.instructor ?? '').trim();
    if (!code || !name) return res.status(400).json({ error: 'Class code and name are required.' });
    try {
      const result = await pool.query(
        'INSERT INTO classes (code, name, instructor) VALUES ($1, $2, $3) RETURNING *',
        [code, name, instructor]
      );
      return res.status(201).json({ class: result.rows[0] });
    } catch (error) {
      if (error.code === '23505') return res.status(409).json({ error: 'Class code already exists.' });
      throw error;
    }
  });

  app.get('/api/students', async (_req, res) => {
    const result = await pool.query(`
      SELECT s.*, c.code AS class_code
      FROM students s JOIN classes c ON c.id = s.class_id
      ORDER BY c.code, s.roll_number
    `);
    res.json({ students: result.rows });
  });

  app.post('/api/students', async (req, res) => {
    const roll = String(req.body?.roll_number ?? '').trim().toUpperCase();
    const name = String(req.body?.name ?? '').trim();
    const email = String(req.body?.email ?? '').trim().toLowerCase();
    const classId = Number(req.body?.class_id);
    if (!roll || !name || !Number.isInteger(classId) || classId <= 0) {
      return res.status(400).json({ error: 'Roll number, name and valid class_id are required.' });
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Invalid email address.' });
    }
    const cls = await pool.query('SELECT id FROM classes WHERE id = $1', [classId]);
    if (!cls.rowCount) return res.status(404).json({ error: 'Class not found.' });
    try {
      const result = await pool.query(
        'INSERT INTO students (roll_number, name, email, class_id) VALUES ($1, $2, $3, $4) RETURNING *',
        [roll, name, email, classId]
      );
      return res.status(201).json({ student: result.rows[0] });
    } catch (error) {
      if (error.code === '23505') return res.status(409).json({ error: 'Roll number already exists in this class.' });
      throw error;
    }
  });

  app.get('/api/attendance', async (req, res) => {
    const filters = [];
    const params = [];
    if (req.query.date !== undefined) {
      const date = String(req.query.date);
      if (!isValidDate(date)) return res.status(400).json({ error: 'Date must be a valid YYYY-MM-DD date.' });
      params.push(date);
      filters.push(`a.date = $${params.length}`);
    }
    if (req.query.student_id !== undefined) {
      const studentId = Number(req.query.student_id);
      if (!Number.isInteger(studentId) || studentId <= 0) {
        return res.status(400).json({ error: 'student_id must be a positive integer.' });
      }
      params.push(studentId);
      filters.push(`a.student_id = $${params.length}`);
    }
    if (req.query.class_id !== undefined) {
      const classId = Number(req.query.class_id);
      if (!Number.isInteger(classId) || classId <= 0) {
        return res.status(400).json({ error: 'class_id must be a positive integer.' });
      }
      params.push(classId);
      filters.push(`s.class_id = $${params.length}`);
    }
    const where = filters.length ? 'WHERE ' + filters.join(' AND ') : '';
    const result = await pool.query(`
      SELECT a.id, a.student_id, s.roll_number, s.name AS student_name,
             c.id AS class_id, c.code AS class_code, a.date, a.status
      FROM attendance a
      JOIN students s ON s.id = a.student_id
      JOIN classes c ON c.id = s.class_id
      ${where}
      ORDER BY a.date DESC, c.code, s.roll_number
    `, params);
    res.json({ attendance: result.rows });
  });

  app.post('/api/attendance', async (req, res) => {
    const studentId = Number(req.body?.student_id);
    const date = String(req.body?.date ?? '');
    const status = String(req.body?.status ?? '').toLowerCase();
    if (!Number.isInteger(studentId) || studentId <= 0 || !isValidDate(date) || !['present', 'absent', 'late'].includes(status)) {
      return res.status(400).json({ error: 'Valid student_id, date and attendance status are required.' });
    }
    const student = await pool.query('SELECT id FROM students WHERE id = $1', [studentId]);
    if (!student.rowCount) return res.status(404).json({ error: 'Student not found.' });
    await pool.query(`
      INSERT INTO attendance (student_id, date, status) VALUES ($1, $2, $3)
      ON CONFLICT(student_id, date) DO UPDATE SET status = EXCLUDED.status
    `, [studentId, date, status]);
    res.status(201).json({ saved: true });
  });

  app.use('/api', (_req, res) => res.status(404).json({ error: 'API endpoint not found.' }));
  app.use(express.static(resolve(root, 'public')));
  app.use((error, _req, res, _next) => {
    console.error(error);
    res.status(500).json({ error: 'Internal server error.' });
  });
  app.locals.pool = pool;
  return app;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const app = await createApp();
  const port = Number(process.env.PORT || 3000);
  const server = app.listen(port, '0.0.0.0', () => console.log(`AttendTrack running on port ${port}`));
  const stop = () => server.close(async () => { await app.locals.pool.end(); process.exit(0); });
  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
}
 + params.length);
    }
    if (req.query.class_id !== undefined) {
      const classId = Number(req.query.class_id);
      if (!Number.isInteger(classId) || classId <= 0) {
        return res.status(400).json({ error: 'class_id must be a positive integer.' });
      }
      params.push(classId);
      filters.push(`s.class_id = ${params.length}`);
    }
    const where = filters.length ? 'WHERE ' + filters.join(' AND ') : '';
    const result = await pool.query(`
      SELECT a.id, a.student_id, s.roll_number, s.name AS student_name,
             c.id AS class_id, c.code AS class_code, a.date, a.status
      FROM attendance a
      JOIN students s ON s.id = a.student_id
      JOIN classes c ON c.id = s.class_id
      ${where}
      ORDER BY a.date DESC, c.code, s.roll_number
    `, params);
    res.json({ attendance: result.rows });
  });

  app.post('/api/attendance', async (req, res) => {
    const studentId = Number(req.body?.student_id);
    const date = String(req.body?.date ?? '');
    const status = String(req.body?.status ?? '').toLowerCase();
    if (!Number.isInteger(studentId) || studentId <= 0 || !isValidDate(date) || !['present', 'absent', 'late'].includes(status)) {
      return res.status(400).json({ error: 'Valid student_id, date and attendance status are required.' });
    }
    const student = await pool.query('SELECT id FROM students WHERE id = $1', [studentId]);
    if (!student.rowCount) return res.status(404).json({ error: 'Student not found.' });
    await pool.query(`
      INSERT INTO attendance (student_id, date, status) VALUES ($1, $2, $3)
      ON CONFLICT(student_id, date) DO UPDATE SET status = EXCLUDED.status
    `, [studentId, date, status]);
    res.status(201).json({ saved: true });
  });

  app.use('/api', (_req, res) => res.status(404).json({ error: 'API endpoint not found.' }));
  app.use(express.static(resolve(root, 'public')));
  app.use((error, _req, res, _next) => {
    console.error(error);
    res.status(500).json({ error: 'Internal server error.' });
  });
  app.locals.pool = pool;
  return app;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const app = await createApp();
  const port = Number(process.env.PORT || 3000);
  const server = app.listen(port, '0.0.0.0', () => console.log(`AttendTrack running on port ${port}`));
  const stop = () => server.close(async () => { await app.locals.pool.end(); process.exit(0); });
  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
}
 + params.length);
    }
    const where = filters.length ? 'WHERE ' + filters.join(' AND ') : '';
    const result = await pool.query(`
      SELECT a.id, a.student_id, s.roll_number, s.name AS student_name,
             c.id AS class_id, c.code AS class_code, a.date, a.status
      FROM attendance a
      JOIN students s ON s.id = a.student_id
      JOIN classes c ON c.id = s.class_id
      ${where}
      ORDER BY a.date DESC, c.code, s.roll_number
    `, params);
    res.json({ attendance: result.rows });
  });

  app.post('/api/attendance', async (req, res) => {
    const studentId = Number(req.body?.student_id);
    const date = String(req.body?.date ?? '');
    const status = String(req.body?.status ?? '').toLowerCase();
    if (!Number.isInteger(studentId) || studentId <= 0 || !isValidDate(date) || !['present', 'absent', 'late'].includes(status)) {
      return res.status(400).json({ error: 'Valid student_id, date and attendance status are required.' });
    }
    const student = await pool.query('SELECT id FROM students WHERE id = $1', [studentId]);
    if (!student.rowCount) return res.status(404).json({ error: 'Student not found.' });
    await pool.query(`
      INSERT INTO attendance (student_id, date, status) VALUES ($1, $2, $3)
      ON CONFLICT(student_id, date) DO UPDATE SET status = EXCLUDED.status
    `, [studentId, date, status]);
    res.status(201).json({ saved: true });
  });

  app.use('/api', (_req, res) => res.status(404).json({ error: 'API endpoint not found.' }));
  app.use(express.static(resolve(root, 'public')));
  app.use((error, _req, res, _next) => {
    console.error(error);
    res.status(500).json({ error: 'Internal server error.' });
  });
  app.locals.pool = pool;
  return app;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const app = await createApp();
  const port = Number(process.env.PORT || 3000);
  const server = app.listen(port, '0.0.0.0', () => console.log(`AttendTrack running on port ${port}`));
  const stop = () => server.close(async () => { await app.locals.pool.end(); process.exit(0); });
  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
}
 + params.length);
    }
    if (req.query.class_id !== undefined) {
      const classId = Number(req.query.class_id);
      if (!Number.isInteger(classId) || classId <= 0) {
        return res.status(400).json({ error: 'class_id must be a positive integer.' });
      }
      params.push(classId);
      filters.push(`s.class_id = ${params.length}`);
    }
    const where = filters.length ? 'WHERE ' + filters.join(' AND ') : '';
    const result = await pool.query(`
      SELECT a.id, a.student_id, s.roll_number, s.name AS student_name,
             c.id AS class_id, c.code AS class_code, a.date, a.status
      FROM attendance a
      JOIN students s ON s.id = a.student_id
      JOIN classes c ON c.id = s.class_id
      ${where}
      ORDER BY a.date DESC, c.code, s.roll_number
    `, params);
    res.json({ attendance: result.rows });
  });

  app.post('/api/attendance', async (req, res) => {
    const studentId = Number(req.body?.student_id);
    const date = String(req.body?.date ?? '');
    const status = String(req.body?.status ?? '').toLowerCase();
    if (!Number.isInteger(studentId) || studentId <= 0 || !isValidDate(date) || !['present', 'absent', 'late'].includes(status)) {
      return res.status(400).json({ error: 'Valid student_id, date and attendance status are required.' });
    }
    const student = await pool.query('SELECT id FROM students WHERE id = $1', [studentId]);
    if (!student.rowCount) return res.status(404).json({ error: 'Student not found.' });
    await pool.query(`
      INSERT INTO attendance (student_id, date, status) VALUES ($1, $2, $3)
      ON CONFLICT(student_id, date) DO UPDATE SET status = EXCLUDED.status
    `, [studentId, date, status]);
    res.status(201).json({ saved: true });
  });

  app.use('/api', (_req, res) => res.status(404).json({ error: 'API endpoint not found.' }));
  app.use(express.static(resolve(root, 'public')));
  app.use((error, _req, res, _next) => {
    console.error(error);
    res.status(500).json({ error: 'Internal server error.' });
  });
  app.locals.pool = pool;
  return app;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const app = await createApp();
  const port = Number(process.env.PORT || 3000);
  const server = app.listen(port, '0.0.0.0', () => console.log(`AttendTrack running on port ${port}`));
  const stop = () => server.close(async () => { await app.locals.pool.end(); process.exit(0); });
  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
}
