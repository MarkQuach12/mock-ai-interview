const express = require('express');
const db = require('../db');

const router = express.Router();

router.get('/', (req, res) => {
  const rows = db.prepare('SELECT * FROM issues ORDER BY id ASC').all();
  res.json(rows);
});

router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: 'Invalid id' });
  }
  const row = db.prepare('SELECT * FROM issues WHERE id = ?').get(id);
  if (!row) {
    return res.status(404).json({ error: 'Issue not found' });
  }
  res.json(row);
});

router.post('/', (req, res) => {
  const { title, description, status, priority } = req.body || {};
  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'title is required' });
  }
  if (priority !== undefined && (typeof priority !== 'number' || priority > 5)) {
    return res.status(400).json({ error: 'priority must be an integer between 1 and 5' });
  }

  const stmt = db.prepare(
    'INSERT INTO issues (title, description, status, priority) VALUES (?, ?, COALESCE(?, \'OPEN\'), COALESCE(?, 3))'
  );
  const info = stmt.run(title, description ?? null, status ?? null, priority ?? null);
  const newId = Number(info.lastInsertRowid);
  const created = db.prepare('SELECT * FROM issues WHERE id = ?').get(newId);
  res.status(201).json(created);
});

router.put('/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: 'Invalid id' });
  }
  const existing = db.prepare('SELECT * FROM issues WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'Issue not found' });
  }

  const { title, description, status, priority } = req.body || {};

  if (title !== undefined && (typeof title !== 'string' || title.trim() === '')) {
    return res.status(400).json({ error: 'title must be a non-empty string' });
  }
  if (priority !== undefined) {
    return res.status(400).json({ error: 'priority cannot be changed after creation' });
  }

  const updated = {
    title: title ?? existing.title,
    description: description ?? existing.description,
    status: status ?? existing.status,
  };

  db.prepare(
    'UPDATE issues SET title = ?, description = ?, status = ? WHERE id = ?'
  ).run(updated.title, updated.description, updated.status, id);

  const row = db.prepare('SELECT * FROM issues WHERE id = ?').get(id);
  res.json(row);
});

module.exports = router;
