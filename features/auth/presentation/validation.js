import { body, validationResult } from 'express-validator';
import { ValidationError } from '../../../shared/errors/ValidationError.js';

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return next(
      new ValidationError(
        'Validation failed',
        errors.array().map((error) => ({
          field: error.path,
          message: error.msg,
        }))
      )
    );
  }

  return next();
};

export const validateRegister = [
  body('name').custom((value) => {
    if (!value || value.trim() === '') {
      throw new Error('Name is required');
    }

    return true;
  }),

  body('email').custom((value) => {
    if (!value || value.trim() === '') {
      throw new Error('Email is required');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(value)) {
      throw new Error('Valid email is required');
    }

    return true;
  }),

  body('password').custom((value) => {
    if (!value || value.trim() === '') {
      throw new Error('Password is required');
    }

    if (value.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }

    return true;
  }),

  handleValidation,
];

export const validateLogin = [
  body('email').custom((value) => {
    if (!value || value.trim() === '') {
      throw new Error('Email is required');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(value)) {
      throw new Error('Valid email is required');
    }

    return true;
  }),

  body('password').custom((value) => {
    if (!value || value.trim() === '') {
      throw new Error('Password is required');
    }

    if (value.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }

    return true;
  }),

  handleValidation,
];