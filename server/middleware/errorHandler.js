// eslint-disable-next-line no-unused-vars
export function errorHandler(err, _req, res, _next) {
  const statusCode = err.statusCode || 500;
  const errors = Array.isArray(err.errors) ? err.errors : [];

  if (!err.isOperational) {
    console.error(err);
  }

  const message = err.isOperational
    ? err.message
    : "Something went wrong. Please try again later.";

  res.status(statusCode).json({
    success: false,
    message,
    errors,
  });
}
