import { userModel } from "../models/user.schema.js";
import { Types } from "mongoose";
import type {
  authenticatedUser,
  createUserInput,
  storedUser,
} from "../types/user/user.types.js";

const toStoredUser = (user: {
  _id: Types.ObjectId;
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
  updatedAt: Date;
}): storedUser => {
  return {
    _id: user._id,
    id: user.id,
    name: user.name,
    email: user.email,
    passwordHash: user.passwordHash,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
};

export const createUser = async (
  user: createUserInput,
): Promise<storedUser> => {
  const createdUser = await userModel.create({
    id: user.id,
    name: user.name,
    email: user.email,
    passwordHash: user.passwordHash,
  });
  return toStoredUser(createdUser);
};

export const getUserByEmail = async (
  email: string,
): Promise<storedUser | null> => {
  const user = await userModel.findOne({
    email: email,
  });

  if (!user) return null;

  return toStoredUser(user);
};

export const getPublicUser = (user: storedUser): authenticatedUser => {
  return {
    id: `${user._id}`,
    name: user.name,
    email: user.email,
  };
};
