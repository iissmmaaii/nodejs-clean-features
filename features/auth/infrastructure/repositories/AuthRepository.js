import { UserModel } from '../models/user.model.js';

export class AuthRepository extends IAuthRepository {
  async findByEmail(email) {
    return UserModel.findOne({ where: { email } });
  }

  async create(data) {
    return UserModel.create(data);
  }
}
