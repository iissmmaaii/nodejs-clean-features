import { logger } from '../../config/logger.js';

export const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal server error';
  const errors = err.errors || [];

  logger.error({
    message,
    statusCode,
    path: req.originalUrl,
    method: req.method,
    errors,
    stack: err.stack,
  });

  return res.status(statusCode).json({
    success: false,
    message,
    errors,
  });
};