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

export const registerUser = async (req, res) => {
  const { username, email, password } = req.body;
  let errors = [];
  if (!username || username.trim == "" || username.length < 3) {
    errors.push({
      message: "Invalid username length must be greater than 3",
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

  if (errors.length !== 0) {
    return res.status(400).json({
      errors,
    });
  }

  const isAlreadyExists = await User.findOne({
    $or: [{ username }, { email }],
  });
  if (!isAlreadyExists) {
    return res.status(404).json({
      message: "User already Exists",
    });
  }
  const hashedPassword = await hash(password);

  const newUser = await User.create({
    username,
    email,
    password: hashedPassword,
  });

  const access_token = createAccessToken({
    id: newUser._id,
    username: newUser.username,
  });
  const refresh_token = createRefreshToken({
    id: newUser._id,
    username: newUser.username,
  });

  // create a session for the user

  const hashed_refreshToken = await hash(refresh_token);

  await Session.create({
    user: newUser._id,
    refreshToken: hashed_refreshToken,
  });

  res.cookie("refreshToken", refresh_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.status(201).json({
    message: "New user registered",
    user: newUser,
    access_token,
  });
};

export const loginUser = async (req, res) => {
  const { username, password } = req.body;
  let errors = [];
  if (!username || username.trim == "" || username.length < 3) {
    errors.push({
      message: "Invalid username length must be greater than 3",
      path: "username",
    });
  }
  if (!password || password.trim() === "" || password.length < 6) {
    errors.push({
      message: "Invalid password atleast 6 characters long",
      path: "password",
    });
  }

  if (errors.length !== 0) {
    return res.status(400).json({
      errors,
    });
  }

  const user = await User.findOne({ username });
  if (!user) {
    return res.status(404).json({
      message: "User with this username does not exists",
    });
  }

  // verify the password saved in the database witht he password entered by the user

  const verifyPassword = comparePassword(password, user.password);

  if (!verifyPassword) {
    return res.status(404).json({
      message: "invalid password",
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

  // now update the existing session of the login user if found
  const session = await Session.findOneAndUpdate(
    { user: user._id },
    { refreshToken: hashedRefreshToken },
    { upsert: true },
  );

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.status(200).json({
    message: "User logged in successfully",
    user: user,
    accessToken,
  });
};

export const logoutUser = async (req, res) => {
  try {
    const { refreshToken } = req.cookies;
    if (!refreshToken) {
      return res.status(404).json({
        message: "Invalid refresh token",
      });
    }
    // decode the refresh token to find the user id and the username
    const decoded = verifyRefreshToken(refreshToken);
    if (!decoded) {
      return res.status(404).json({
        message: "Invalid refresh token",
      });
    }
    // find the session on the basis of hte decoded.id and delete it
    const session = await Session.findOne({ user: decoded.id });
    if (!session) {
      return res.status(404).json({
        message: "Session not found login first",
      });
    }
    // session found delete it now
    await Session.findOneAndDelete({ user: decoded.id });

    return res.status(200).json({
      message: "Log out successfully",
      user: {
        id: decoded.id,
        username: decoded.username,
      },
    });
  } catch (error) {
    return res.status(404).json({
      message: "Invalid refresh token",
    });
  }
};

export const refesh = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return res.status(404).json({
        message: "Refresh token not found",
      });
    }
    // verify the token
    const decoded = verifyRefreshToken(refreshToken);
    if (!decoded) {
      return res.status(404).json({
        message: "Invalid refresh token",
      });
    }

    const session = await Session.findOne({ user: decoded.id });
    if (!session) {
      return res.status(404).json({
        message: "Session not found",
      });
    }

    // verify the refresh token with the session refresh token
    const verifyToken = await comparePassword(
      refreshToken,
      session.refreshToken,
    );
    if (!verifyToken) {
      await Session.findOneAndDelete({ user: decoded.id });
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

    // hash the refresh token and update into the database and cookies
    const hashedRefreshToken = await hash(newRefreshToken);
    await Session.findOneAndUpdate(
      {
        user: decoded.id,
      },
      {
        refreshToken: newRefreshToken,
      },
    );

    res.cookie("refreshToken", newRefreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      message: "Token refreshed successfully",
      newAccessToken,
    });
  } catch (error) {
    return res.status(404).json({
      message: "Invalid refresh token",
      error: error.message,
    });
  }
};
