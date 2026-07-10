// eslint-disable-next-line no-unused-vars
export function errorHandler(err, _req, res, _next) {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";
  const errors = Array.isArray(err.errors) ? err.errors : [];

  res.status(statusCode).json({
    success: false,
    message,
    errors,
  });
}
