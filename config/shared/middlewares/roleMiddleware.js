import { ForbiddenError } from '../errors/ForbiddenError.js';

export const roleMiddleware = (role) => {
  return (req, res, next) => {
    if (!req.user || req.user.role !== role) {
      return next(new ForbiddenError('You do not have permission'));
    }

    next();
  };
};