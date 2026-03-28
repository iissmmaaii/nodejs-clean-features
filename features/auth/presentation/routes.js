import { Router } from 'express';
import { validateRegister, validateLogin } from './validation.js';

export const buildAuthRoutes = (authController) => {
  const router = Router();

  router.post('/register', validateRegister, authController.register);
  router.post('/login', validateLogin, authController.login);

  return router;
};
