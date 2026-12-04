const test = require('node:test');
const request = require('supertest');
const app = require('../src/app');
const { version } = require('../package.json');

test('GET /health returns a JSON status of ok', async () => {
  await request(app)
    .get('/health')
    .expect('Content-Type', /json/)
    .expect(200, { status: 'ok' });
});

test('GET /version returns the package version as JSON', async () => {
  await request(app)
    .get('/version')
    .expect('Content-Type', /json/)
    .expect(200, { version });
});