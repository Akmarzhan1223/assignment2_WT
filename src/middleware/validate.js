const { validateFields } = require('../models/events.model');

function validate({ partial = false } = {}) {
  return (req, res, next) => {
    const errors = validateFields(req.body || {}, { partial });
    if (errors.length) {
      return res.status(400).json({
        error: {
          status: 400,
          message: 'Validation failed',
          details: errors,
        },
      });
    }
    next();
  };
}

module.exports = validate;