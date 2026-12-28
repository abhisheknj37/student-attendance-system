import { describe, it, before, beforeEach, after } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/server.js';

describe('AttendTrack API', () => {
  let app, server, baseUrl, sequence = 0;

  before(async () => {
    app = await createApp();
    await new Promise(resolve => {
      server = app.listen(0, '127.0.0.1', () => {
        baseUrl = `http://127.0.0.1:${server.address().port}`;
        resolve();
      });
    });
  });

  beforeEach(async () => {
    await app.locals.pool.query('TRUNCATE TABLE attendance, students, classes RESTART IDENTITY CASCADE');
  });

  after(async () => {
    await new Promise(resolve => server.close(resolve));
    await app.locals.pool.end();
  });

  async function request(path, options) {
    const response = await fetch(baseUrl + path, {
      headers: { 'Content-Type': 'application/json' },
      ...options
    });
    return { status: response.status, body: await response.json() };
  }

  async function createStudent() {
    sequence += 1;
    const cls = await request('/api/classes', {
      method: 'POST',
      body: JSON.stringify({ code: `CS-${sequence}`, name: 'Computer Science' })
    });
    const student = await request('/api/students', {
      method: 'POST',
      body: JSON.stringify({
        roll_number: `CS-${sequence}-01`,
        name: 'Asha Rao',
        email: 'asha@example.com',
        class_id: cls.body.class.id
      })
    });
    assert.equal(student.status, 201);
    return student.body.student;
  }

  it('returns a healthy status', async () => {
    const result = await request('/api/health');
    assert.equal(result.status, 200);
    assert.equal(result.body.status, 'ok');
  });

  it('rejects malformed JSON with a client error', async () => {
    const response = await fetch(baseUrl + '/api/classes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{"code":'
    });
    const body = await response.json();
    assert.equal(response.status, 400);
    assert.equal(body.error, 'Invalid JSON request body.');
  });

  it('creates a class and rejects duplicate class codes', async () => {
    const created = await request('/api/classes', {
      method: 'POST',
      body: JSON.stringify({ code: 'cs-101', name: 'Computer Science' })
    });
    assert.equal(created.status, 201);
    assert.equal(created.body.class.code, 'CS-101');

    const duplicate = await request('/api/classes', {
      method: 'POST',
      body: JSON.stringify({ code: 'CS-101', name: 'Duplicate' })
    });
    assert.equal(duplicate.status, 409);
  });

  it('creates a student for an existing class', async () => {
    const student = await createStudent();
    assert.equal(student.roll_number, 'CS-1-01');
  });

  it('records attendance for a student on a valid date', async () => {
    const student = await createStudent();
    const result = await request('/api/attendance', {
      method: 'POST',
      body: JSON.stringify({ student_id: student.id, date: '2026-12-28', status: 'present' })
    });
    assert.equal(result.status, 201);
    assert.equal(result.body.saved, true);
  });

  it('rejects invalid calendar dates and unsupported statuses', async () => {
    const student = await createStudent();
    const invalidDate = await request('/api/attendance', {
      method: 'POST',
      body: JSON.stringify({ student_id: student.id, date: '2026-02-30', status: 'present' })
    });
    assert.equal(invalidDate.status, 400);

    const invalidStatus = await request('/api/attendance', {
      method: 'POST',
      body: JSON.stringify({ student_id: student.id, date: '2026-12-28', status: 'holiday' })
    });
    assert.equal(invalidStatus.status, 400);
  });

  it('returns not found when attendance references a missing student', async () => {
    const result = await request('/api/attendance', {
      method: 'POST',
      body: JSON.stringify({ student_id: 999999, date: '2026-12-28', status: 'absent' })
    });
    assert.equal(result.status, 404);
  });

  it('updates a duplicate student-date record instead of creating another', async () => {
    const student = await createStudent();
    const first = await request('/api/attendance', {
      method: 'POST',
      body: JSON.stringify({ student_id: student.id, date: '2026-12-27', status: 'present' })
    });
    const updated = await request('/api/attendance', {
      method: 'POST',
      body: JSON.stringify({ student_id: student.id, date: '2026-12-27', status: 'late' })
    });
    const history = await request(`/api/attendance?student_id=${student.id}`);

    assert.equal(first.status, 201);
    assert.equal(updated.status, 201);
    assert.equal(history.status, 200);
    assert.equal(history.body.attendance.length, 1);
    assert.equal(history.body.attendance[0].status, 'late');
  });

  it('filters attendance history by date and rejects invalid filters', async () => {
    const student = await createStudent();
    await request('/api/attendance', {
      method: 'POST',
      body: JSON.stringify({ student_id: student.id, date: '2026-12-26', status: 'absent' })
    });

    const filtered = await request('/api/attendance?date=2026-12-26');
    const invalid = await request('/api/attendance?date=2026-02-30');

    assert.equal(filtered.status, 200);
    assert.ok(filtered.body.attendance.some(row => row.student_id === student.id));
    assert.equal(invalid.status, 400);
  });

  it('filters attendance history by class and rejects invalid class filters', async () => {
    const first = await createStudent();
    const second = await createStudent();

    await request('/api/attendance', {
      method: 'POST',
      body: JSON.stringify({ student_id: first.id, date: '2026-12-28', status: 'present' })
    });
    await request('/api/attendance', {
      method: 'POST',
      body: JSON.stringify({ student_id: second.id, date: '2026-12-28', status: 'absent' })
    });

    const filtered = await request('/api/attendance?class_id=1');
    const invalid = await request('/api/attendance?class_id=abc');

    assert.equal(filtered.status, 200);
    assert.equal(filtered.body.attendance.length, 1);
    assert.equal(filtered.body.attendance[0].student_id, first.id);
    assert.equal(Number(filtered.body.attendance[0].class_id), 1);
    assert.equal(invalid.status, 400);
  });
});
