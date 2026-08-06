export const success = (res, message = 'OK', data = {}, status = 200) =>
  res.status(status).json({ success: true, message, data });

export const error = (res, message = 'Error', errors = [], status = 400) =>
  res.status(status).json({ success: false, message, errors, statusCode: status });
