const eventsModel = require('../models/events.model');

function getInfo(req, res) {
  res.json({
    data: {
      fullName: 'Akmarzhan Nurtas',
      group: 'SE-2538',
      variant: 5,
      resource: 'Events',
      endpoints: [
        'GET /',
        'GET /api/events',
        'GET /api/events?city=<value>',
        'GET /api/events/:id',
        'POST /api/events',
        'PUT /api/events/:id',
        'PATCH /api/events/:id',
        'DELETE /api/events/:id',
      ],
    },
  });
}

async function list(req, res) {
  const filterValue = req.query[eventsModel.FILTER_FIELD];
  const data = await eventsModel.list({ filterValue });
  res.json({ count: data.length, data });
}

async function getOne(req, res) {
  const record = await eventsModel.findById(req.params.id);
  if (!record) {
    return res.status(404).json({
      error: { status: 404, message: 'Record not found' },
    });
  }
  res.json({ data: record });
}

async function create(req, res) {
  const record = await eventsModel.create(req.body);
  res.set('Location', `/api/events/${record.id}`);
  res.status(201).json({ data: record });
}

async function replace(req, res) {
  const updated = await eventsModel.replace(req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({
      error: { status: 404, message: 'Record not found' },
    });
  }
  res.json({ data: updated });
}

async function patch(req, res) {
  const updated = await eventsModel.patch(req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({
      error: { status: 404, message: 'Record not found' },
    });
  }
  res.json({ data: updated });
}

async function remove(req, res) {
  const removed = await eventsModel.remove(req.params.id);
  if (!removed) {
    return res.status(404).json({
      error: { status: 404, message: 'Record not found' },
    });
  }
  res.status(204).end();
}

module.exports = {
  getInfo,
  list,
  getOne,
  create,
  replace,
  patch,
  remove,
};