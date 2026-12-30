import jwt from "jsonwebtoken";
import type { storedUser, tokenPayload } from "../types/user/user.types.js";

const secret = process.env.AUTH_SECRET ?? "development-auth-secret";

export const buildAuthToken = (user: storedUser) => {
  return jwt.sign(
    {
      sub: user.id,
      name: user.name,
      email: user.email,
    } satisfies tokenPayload,
    secret,
    {
      expiresIn: "1d",
    },
  );
};

export const verifyAuthToken = (token: string): tokenPayload | null => {
  try {
    const decoded = jwt.verify(token, secret);
    if (typeof decoded !== "object" || typeof decoded === null) {
      return null;
    }
    const { sub, email, name } = decoded;
    if (
      typeof sub !== "string" ||
      typeof email !== "string" ||
      typeof name !== "string"
    ) {
      return null;
    }

    return { sub, email, name };
  } catch (error) {
    return null;
  }
};
