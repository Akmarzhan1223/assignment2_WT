function errorHandler(err, req, res, next) {
  if (err && err.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: { status: 400, message: 'Invalid JSON in request body' },
    });
  }

  console.error('Unhandled error:', err);

  if (!res.headersSent) {
    res.status(500).json({
      error: {
        status: 500,
        message: 'Internal server error',
        requestId: req.id,
      },
    });
  }
}

module.exports = errorHandler;