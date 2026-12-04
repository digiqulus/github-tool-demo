const test = require('node:test');
const request = require('supertest');
const app = require('../src/app');

test('GET /health returns a JSON status of ok', async () => {
  await request(app)
    .get('/health')
    .expect('Content-Type', /json/)
    .expect(200, { status: 'ok' });
});