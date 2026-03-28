import { User } from '../../domain/entities/User.js';

export const toUserEntity = (model) => {
  if (!model) return null;

  return new User({
    id: model.id,
    name: model.name,
    email: model.email,
    role: model.role,
    createdAt: model.createdAt,
    updatedAt: model.updatedAt,
  });
};
