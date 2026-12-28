import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/server.js';

describe('AttendTrack API', () => {
  let app, server, baseUrl;
  before(async () => {
    app = createApp({ dbPath: ':memory:' });
    await new Promise(resolve => {
      server = app.listen(0, '127.0.0.1', () => {
        baseUrl = `http://127.0.0.1:${server.address().port}`;
        resolve();
      });
    });
  });
  after(async () => {
    await new Promise(resolve => server.close(resolve));
    app.locals.db.close();
  });
  async function request(path, options) {
    const response = await fetch(baseUrl + path, {
      headers: {'Content-Type':'application/json'}, ...options
    });
    return {status:response.status, body:await response.json()};
  }

  it('returns a healthy status', async () => {
    const result = await request('/api/health');
    assert.equal(result.status, 200);
    assert.equal(result.body.status, 'ok');
  });

  it('creates a class and rejects duplicate class codes', async () => {
    const created = await request('/api/classes', {
      method:'POST', body:JSON.stringify({code:'cs-101', name:'Computer Science'})
    });
    assert.equal(created.status, 201);
    assert.equal(created.body.class.code, 'CS-101');
    const duplicate = await request('/api/classes', {
      method:'POST', body:JSON.stringify({code:'CS-101', name:'Duplicate'})
    });
    assert.equal(duplicate.status, 409);
  });

  it('creates a student for an existing class', async () => {
    const cls = await request('/api/classes', {
      method:'POST', body:JSON.stringify({code:'MA-101', name:'Mathematics'})
    });
    const student = await request('/api/students', {
      method:'POST', body:JSON.stringify({roll_number:'ma01', name:'Asha Rao', email:'asha@example.com', class_id:cls.body.class.id})
    });
    assert.equal(student.status, 201);
    assert.equal(student.body.student.roll_number, 'MA01');
  });
  
  it('records attendance for a student on a valid date', async () => {
    const cls = await request('/api/classes', {
      method:'POST', body:JSON.stringify({code:'CS-202', name:'Algorithms'})
    });
    const student = await request('/api/students', {
      method:'POST', body:JSON.stringify({
        roll_number:'CS202-01', name:'Ravi Kumar', class_id:cls.body.class.id
      })
    });
    const result = await request('/api/attendance', {
      method:'POST', body:JSON.stringify({
        student_id:student.body.student.id, date:'2026-12-28', status:'present'
      })
    });
    assert.equal(result.status, 201);
    assert.equal(result.body.saved, true);
  });
});
