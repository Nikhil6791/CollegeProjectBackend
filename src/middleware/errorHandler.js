export default function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  const message = process.env.NODE_ENV === 'production' ? 'Internal Server Error' : err.message;
  const errors = err.errors || [];
  if (process.env.NODE_ENV !== 'production') console.error(err);
  return res.status(status).json({ success: false, message, errors, statusCode: status });
}
