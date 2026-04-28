const path = require('path');
const fs = require('fs');

const TEST_DB = path.join(__dirname, 'test.db');
process.env.DB_FILE = TEST_DB;

if (fs.existsSync(TEST_DB)) {
  fs.unlinkSync(TEST_DB);
}

const request = require('supertest');
const app = require('../app');
const db = require('../db');

beforeEach(() => {
  db.exec('DELETE FROM issues');
  db.exec("DELETE FROM sqlite_sequence WHERE name = 'issues'");
});

afterAll(() => {
  db.close();
  if (fs.existsSync(TEST_DB)) {
    fs.unlinkSync(TEST_DB);
  }
});

describe('GET /issues', () => {
  test('returns an empty array initially', async () => {
    const res = await request(app).get('/issues');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });
});

describe('POST /issues', () => {
  test('creates an issue and returns it', async () => {
    const res = await request(app)
      .post('/issues')
      .send({ title: 'First bug', description: 'Something broke', priority: 2 });

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({
      id: expect.any(Number),
      title: 'First bug',
      description: 'Something broke',
      status: 'OPEN',
      priority: 2,
    });
  });

  test('returns 400 when title is missing', async () => {
    const res = await request(app).post('/issues').send({ description: 'No title' });
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });
});

describe('GET /issues/:id', () => {
  test('returns the correct issue', async () => {
    const created = await request(app)
      .post('/issues')
      .send({ title: 'Find me', description: 'lookup test', priority: 4 });

    const res = await request(app).get(`/issues/${created.body.id}`);
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({
      id: created.body.id,
      title: 'Find me',
      description: 'lookup test',
      priority: 4,
      status: 'OPEN',
    });
  });
});

describe('PUT /issues/:id', () => {
  test('updates fields correctly', async () => {
    const created = await request(app)
      .post('/issues')
      .send({ title: 'Original', description: 'old', priority: 3 });

    const res = await request(app)
      .put(`/issues/${created.body.id}`)
      .send({ title: 'Updated', status: 'CLOSED' });

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({
      id: created.body.id,
      title: 'Updated',
      description: 'old',
      status: 'CLOSED',
      priority: 3,
    });
  });
});
