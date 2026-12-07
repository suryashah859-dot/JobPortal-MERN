export function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}
export function errorHandler(err, req, res, next) {
  console.error(err);
  const status = err.code === 11000 ? 409 : (err.status || 500);
  res.status(status).json({ message: err.code === 11000 ? 'This record already exists' : (err.message || 'Server error') });
}
