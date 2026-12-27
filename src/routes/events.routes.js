const express = require('express');
const controller = require('../controllers/events.controller');
const validate = require('../middleware/validate');

const router = express.Router();

router
  .route('/')
  .get(controller.list)
  .post(validate({ partial: false }), controller.create)
  .all((req, res) => {
    res.set('Allow', 'GET, POST');
    res.status(405).json({
      error: { status: 405, message: 'Method not allowed' },
    });
  });

router
  .route('/:id')
  .get(controller.getOne)
  .put(validate({ partial: false }), controller.replace)
  .patch(validate({ partial: true }), controller.patch)
  .delete(controller.remove)
  .all((req, res) => {
    res.set('Allow', 'GET, PUT, PATCH, DELETE');
    res.status(405).json({
      error: { status: 405, message: 'Method not allowed' },
    });
  });

module.exports = router;