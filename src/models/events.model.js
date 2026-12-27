const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');

const DATA_DIR = path.join(__dirname, '..', '..', 'data');
const FILE_PATH = path.join(DATA_DIR, 'events.json');

const FILTER_FIELD = 'city';
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

async function ensureFile() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(FILE_PATH);
  } catch {
    await fs.writeFile(FILE_PATH, '[]', 'utf8');
  }
}

async function readAll() {
  await ensureFile();
  const raw = await fs.readFile(FILE_PATH, 'utf8');
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeAll(records) {
  await ensureFile();
  await fs.writeFile(FILE_PATH, JSON.stringify(records, null, 2), 'utf8');
}

function isValidDate(value) {
  if (typeof value !== 'string' || !DATE_REGEX.test(value)) return false;
  const d = new Date(value + 'T00:00:00Z');
  if (isNaN(d.getTime())) return false;
  return d.toISOString().slice(0, 10) === value;
}

function validateFields(body, { partial = false } = {}) {
  const errors = [];
  const has = (key) => Object.prototype.hasOwnProperty.call(body, key);

  if (!partial || has('title')) {
    if (typeof body.title !== 'string' || body.title.trim() === '') {
      errors.push('title is required');
    }
  }
  if (!partial || has('city')) {
    if (typeof body.city !== 'string' || body.city.trim() === '') {
      errors.push('city is required');
    }
  }
  if (!partial || has('date')) {
    if (!isValidDate(body.date)) {
      errors.push('date must be in YYYY-MM-DD format');
    }
  }
  if (!partial || has('capacity')) {
    if (!Number.isInteger(body.capacity) || body.capacity <= 0) {
      errors.push('capacity must be an integer greater than 0');
    }
  }
  if (partial) {
    const known = ['title', 'city', 'date', 'capacity'];
    if (!known.some((k) => has(k))) {
      errors.push('at least one field is required');
    }
  }
  return errors;
}

async function list({ filterValue } = {}) {
  const all = await readAll();
  if (!filterValue) return all;
  return all.filter(
    (r) =>
      typeof r[FILTER_FIELD] === 'string' &&
      r[FILTER_FIELD].toLowerCase() === filterValue.toLowerCase()
  );
}

async function findById(id) {
  const all = await readAll();
  return all.find((r) => r.id === id) || null;
}

async function create(body) {
  const now = new Date().toISOString();
  const record = {
    id: crypto.randomUUID(),
    title: body.title,
    city: body.city,
    date: body.date,
    capacity: body.capacity,
    createdAt: now,
    updatedAt: now,
  };
  const all = await readAll();
  all.push(record);
  await writeAll(all);
  return record;
}

async function replace(id, body) {
  const all = await readAll();
  const index = all.findIndex((r) => r.id === id);
  if (index === -1) return null;
  const existing = all[index];
  const updated = {
    id: existing.id,
    title: body.title,
    city: body.city,
    date: body.date,
    capacity: body.capacity,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  };
  all[index] = updated;
  await writeAll(all);
  return updated;
}

async function patch(id, body) {
  const all = await readAll();
  const index = all.findIndex((r) => r.id === id);
  if (index === -1) return null;
  const existing = all[index];
  const updated = { ...existing, updatedAt: new Date().toISOString() };
  for (const field of ['title', 'city', 'date', 'capacity']) {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      updated[field] = body[field];
    }
  }
  all[index] = updated;
  await writeAll(all);
  return updated;
}

async function remove(id) {
  const all = await readAll();
  const index = all.findIndex((r) => r.id === id);
  if (index === -1) return false;
  all.splice(index, 1);
  await writeAll(all);
  return true;
}

module.exports = {
  FILTER_FIELD,
  validateFields,
  list,
  findById,
  create,
  replace,
  patch,
  remove,
};