import type { Request, Response } from "express";
import { randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
import { buildAuthToken } from "../utils/auth.util.js";
import type {
  createUserInput,
  RegisterRequestBody,
} from "../types/user/user.types.js";
import { createUser, getPublicUser, getUserByEmail } from "../dao/user.dao.js";

export const register = async (
  req: Request<Record<string, never>, unknown, RegisterRequestBody>,
  res: Response,
) => {
  const { name, email, password } = req.body;
  if (!email || !password) {
    return res.status(404).json({
      message: "Email and the password are required",
    });
  }

  const normalizedEmail = email.trim().toLowerCase();

  if (await getUserByEmail(normalizedEmail)) {
    return res.status(404).json({
      message: "User already exists",
    });
  }

  const userData: createUserInput = {
    id: randomUUID(),
    name: name?.trim() || "Anoynmous",
    email: normalizedEmail,
    passwordHash: await bcrypt.hash(password, 10),
  };

  const user = await createUser(userData);

  return res.status(201).json({
    message: "user registered sccessfully",
    build: buildAuthToken(user),
  });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(404).json({
      message: "Email and password are required",
    });
  }
  const user = await getUserByEmail(email.trim().toLowerCase());
  if (!user) {
    return res.status(404).json({
      message: "User with this email does not exist ",
    });
  }
  const matches = await bcrypt.compare(password, user.passwordHash);
  if (!matches) {
    return res.status(404).json({
      message: "Invalid credentials",
    });
  }

  return res.status(200).json({
    message:"Login successfull",
    token:buildAuthToken(user),
    user:getPublicUser(user)
  })
};
