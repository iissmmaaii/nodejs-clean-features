import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { BadRequestError } from '../../../../shared/errors/BadRequestError.js';
import { AuthResponseDto } from '../dtos/AuthResponseDto.js';

export class RegisterUserUseCase {
  constructor(authRepository) {
    this.authRepository = authRepository;
  }

  async execute({ name, email, password }) {
    const existingUser = await this.authRepository.findByEmail(email);

    if (existingUser) {
      throw new BadRequestError('Email already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await this.authRepository.create({
      name,
      email,
      password: hashedPassword,
      role: 'USER',
    });

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
        name: user.name,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN || '1d',
      }
    );

    return new AuthResponseDto({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  }
}