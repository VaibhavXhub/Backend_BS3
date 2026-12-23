import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import config from "../config/config.js";

// to hash anything
export const hash = async (plainText) => {
  return await bcrypt.hash(plainText, 10);
};

// create access token
export const createAccessToken = (payload) => {
  return jwt.sign(payload, config.ACCESS_TOKEN_SECRET, {
    expiresIn: config.ACCESS_TOKEN_EXPIRY,
  });
};

// generate refresh token
export const createRefreshToken = (payload) => {
  return jwt.sign(payload, config.REFRESH_TOKEN_SECRET, {
    expiresIn: config.REFRESH_TOKEN_EXPIRY,
  });
};

// verify access token
export const verifyAccessToken = (token) => {
  return jwt.verify(token, config.ACCESS_TOKEN_SECRET);
};

// verify access token
export const verifyRefreshToken = (token) => {
  return jwt.verify(token, config.REFRESH_TOKEN_SECRET);
};

// comapre the password

export const comparePassword = async (plainText, hashedDbPassword) => {
    return await bcrypt.compare(plainText,hashedDbPassword)
};
