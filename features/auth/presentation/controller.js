import { asyncHandler } from '../../../shared/utils/asyncHandler.js';
import { successResponse } from '../../../shared/utils/apiResponse.js';

export class AuthController {
  constructor(registerUserUseCase, loginUserUseCase) {
    this.registerUserUseCase = registerUserUseCase;
    this.loginUserUseCase = loginUserUseCase;
  }

  register = asyncHandler(async (req, res) => {
    const result = await this.registerUserUseCase.execute(req.body);
    return successResponse(res, result, 'Registration successful', 201);
  });

  login = asyncHandler(async (req, res) => {
    const result = await this.loginUserUseCase.execute(req.body);
    return successResponse(res, result, 'Login successful');
  });
}
