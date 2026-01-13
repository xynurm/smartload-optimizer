function errorMiddleware(err, req, res, next) {
  console.error('❌ Error:', err);

  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    statusCode = 400;
    message = 'Invalid JSON payload';
  }

  if (err.type === 'entity.too.large') {
    statusCode = 413;
    message = 'Payload too large';
  }

  res.status(statusCode).json({
    error: message
  });
}

module.exports = errorMiddleware;
