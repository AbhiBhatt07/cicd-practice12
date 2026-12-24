const { test, before, after } = require('node:test');
const assert = require('node:assert');
const app = require('../src/app');

let server;
let baseUrl;

before(() => {
  server = app.listen(0);
  baseUrl = `http://localhost:${server.address().port}`;
});

after(() => {
  server.close();
});

test('GET / returns a message', async () => {
  const res = await fetch(`${baseUrl}/`);
  assert.strictEqual(res.status, 200);
  const body = await res.json();
  assert.match(body.message, /cicd-practice12/);
});

test('GET /health returns ok', async () => {
  const res = await fetch(`${baseUrl}/health`);
  assert.strictEqual(res.status, 200);
  const body = await res.json();
  assert.strictEqual(body.status, 'ok');
});

test('GET /api/add adds two numbers', async () => {
  const res = await fetch(`${baseUrl}/api/add?a=2&b=3`);
  const body = await res.json();
  assert.strictEqual(body.result, 5);
});

test('GET /api/add rejects bad input', async () => {
  const res = await fetch(`${baseUrl}/api/add?a=x&b=3`);
  assert.strictEqual(res.status, 400);
});
