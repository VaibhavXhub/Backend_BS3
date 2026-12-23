import User from "../models/user.model.js";
import {
  hash,
  createAccessToken,
  createRefreshToken,
  verifyRefreshToken,
  verifyAccessToken,
  comparePassword,
} from "../utils/auth.utils.js";
import Session from "../models/session.model.js";
import { decode } from "jsonwebtoken";
import { compare } from "bcryptjs";

export const registerUser = async (req, res) => {
  const { username, email, password } = req.body;
  const errors = [];

  if (!username || username.trim() === "" || username.length < 3) {
    errors.push({
      message: "Username is invalid length should be grater than 3 ",
      path: "username",
    });
  }

  if (
    !email ||
    email.trim() === "" ||
    !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email.trim())
  ) {
    errors.push({ message: "Email is invalid", path: "email" });
  }

  if (!password || password.trim() === "" || password.length < 6) {
    errors.push({
      message: "Invalid password atleast 6 characters long",
      path: "password",
    });
  }

  if (errors.length > 0) {
    return res.status(400).json({
      errors,
    });
  }
  const isUserExists = await User.findOne({
    $or: [{ username }, { email }],
  });

  if (isUserExists) {
    return res.status(404).json({
      message: "User already exists",
    });
  }
  const hashedPassword = await hash(password);

  const newUser = await User.create({
    username,
    email,
    password: hashedPassword,
  });

  const accessToken = createAccessToken({
    id: newUser._id,
    username: newUser.username,
  });
  const refreshToken = createRefreshToken({
    id: newUser._id,
    username: newUser.username,
  });
  // create a new sessin
  const hashRefreshToken = await hash(refreshToken);

  await Session.create({
    user: newUser._id,
    refreshToken: hashRefreshToken,
  });

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return res.status(201).json({
    message: "User created successfully",
    user: newUser,
    accessToken,
  });
};

export const loginUser = async (req, res) => {
  const { username, email, password } = req.body;
  let errors = [];
  if (!username || username.trim() === "" || username.length < 3) {
    errors.push({
      message: "Username is invalid length should be grater than 3 ",
      path: "username",
    });
  }

  if (
    !email ||
    email.trim() === "" ||
    !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email.trim())
  ) {
    errors.push({ message: "Email is invalid", path: "email" });
  }

  if (!password || password.trim() === "" || password.length < 6) {
    errors.push({
      message: "Invalid password atleast 6 characters long",
      path: "password",
    });
  }

  if (errors.length > 0) {
    return res.status(400).json({
      errors,
    });
  }

  const user = await User.findOne({
    $and: [{ username }, { email }],
  }).select("+password");

  if (!user) {
    return res.status(404).json({
      message: "Invalid usename/email",
    });
  }

  const verifyPassword = comparePassword(password, user.password);

  if (!verifyPassword) {
    return res.status(404).json({
      message: "Invalid password",
    });
  }

  const accessToken = createAccessToken({
    id: user._id,
    username: user.username,
  });
  const refreshToken = createRefreshToken({
    id: user._id,
    username: user.username,
  });

  const hashedRefreshToken = await hash(refreshToken);

  await Session.findOneAndUpdate(
    { user: user._id },
    {
      refreshToken: hashedRefreshToken,
    },
    {
      upsert: true,
    },
  );

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return res.status(200).json({
    message: "user logged in successfully",
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
    accessToken,
  });
};

export const logoutUser = async (req, res) => {
  try {
    const { refreshToken } = req.cookies;
    if (!refreshToken) {
      return res.status(404).json({
        message: "Refresh token not found",
      });
    }

    const decoded = verifyRefreshToken(refreshToken);
    if (!decoded) {
      return res.status(404).json({
        errors: [{ message: "Refresh token invalid" }],
      });
    }
    const session = await Session.findOne({ user: decoded.id });

    if (!session) {
      return res.status(404).json({
        message: "Session not found ",
      });
    }

    await Session.findOneAndDelete({
      user: decoded.id,
    });

    return res.status(200).json({
      message: "User logouted successfully",
      user: {
        id: decoded.id,
        username: decoded.username,
      },
    });
  } catch (error) {
    return res.status(404).json({
      errors: [
        {
          message: "Invalid refresh token",
        },
      ],
    });
  }
};

export const refresh = async (req, res) => {
  try {
    const { refreshToken } = req.cookies;

    if (!refreshToken) {
      return res.status(404).json({
        message: "Invalid refresh token",
      });
    }

    const decoded = verifyRefreshToken(refreshToken);

    if (!decoded) {
      return res.status(404).json({
        message: "Invalid refresh token",
      });
    }

    const session = await Session.findOne({
      user: decoded.id,
    });

    if (!session) {
      return res.status({
        message: "Session not found",
      });
    }

    const isRefreshTokenValid = await comparePassword(
      refreshToken,
      session.refreshToken,
    );


    if (!isRefreshTokenValid) {
      await Session.findOneAndDelete({
        user: decoded.id,
      });
      return res.status(404).json({
        message: "Invalid refresh token",
      });
    }

    const newAccessToken = createAccessToken({
      id: decoded.id,
      username: decoded.username,
    });
    const newRefreshToken = createRefreshToken({
      id: decoded.id,
      username: decoded.username,
    });

    const hashedRefreshToken = await hash(newRefreshToken);

    await Session.findOneAndUpdate(
      {
        user: decoded.id,
      },
      {
        refreshToken: hashedRefreshToken,
      },
    );

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      message: "New access and refresh token granted successfully",
      newAccessToken,
    });
  } 
  
  
  
  catch (error) {
    return res.status(404).json({
      message: "Invalid req token",
    });
  }
};
