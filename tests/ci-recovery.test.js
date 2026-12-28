import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/server.js';

test('CI recovery lab: health endpoint returns HTTP 200', async t => {
  const app = createApp({ dbPath: ':memory:' });
  const server = await new Promise(resolve => {
    const instance = app.listen(0, '127.0.0.1', () => resolve(instance));
  });

  t.after(async () => {
    await new Promise(resolve => server.close(resolve));
    app.locals.db.close();
  });

  const response = await fetch(`http://127.0.0.1:${server.address().port}/api/health`);
  assert.equal(response.status, 503); // Deliberately incorrect: this commit demonstrates a failing CI test.
});
