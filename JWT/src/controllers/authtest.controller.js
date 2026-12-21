import userModel from "../models/user.model";
import jwt from "jsonwebtoken";
import bcrypt, { hash } from "bcryptjs";

export const registerUser = async (req, res) => {
  const { username, email, password } = req.body;

  const isUserExists = await userModel.findOne({ email });

  if (!isUserExists) {
    return res.status(404).json({
      message: "User already exists",
    });
  }

  const hashPassword = await bcrypt.hash(password, 10);
  // user exist nahi karta to new user banana hai

  const user = await userModel.create({
    username,
    email,
    password: hashPassword,
  });

  // user ban gaya now token assigning honi hai

  const token = jwt.sign(
    { id: user._id, email: user.email, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );

  res.cookie("token", token, {
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 24,
  });

  return res.status(201).json({
    message: "New user registered",
    User: user,
  });
};

export const getCurrentUser = async (req, res) => {
  const token = req.cookie?.token;

  if (!token) {
    return res.status(404).json({
      message: "Invalid token",
    });
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return res.status(401).json({
      message: "Invalid token",
    });
  }

  // find the user based on the decoded token decoded={id:...,email:...,...}

  const user = await userModel.findById(decoded.id);

  if (!user) {
    return res.status(404).json({
      message: "Invalid token",
    });
  }

  return res.status(200).json({
    message: "User fetched successfully",
    User: user,
  });
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  const matchedUser = await userModel.findOne({ email });

  if (!matchedUser) {
    return res.status(404).json({
      message: "User no found Invalid email",
    });
  }

  const comparePass = await bcrypt.compare(password, matchedUser.password);

  if (!comparePass) {
    return res.status(404).json({
      message: "Invalid password",
    });
  }

  // yaha tak email aur password dono verify kiye hai iske aage code tb hi jayega jb dono shi honge so ab user mil gaya hoga and token assign dena hoga

  const token = jwt.sign(
    {
      id: matchedUser._id,
      email: matchedUser.email,
      username: matchedUser.username,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );

  res.cookie("token",token,{
    httpOnly:true,
    maxAge:(1000*60*60*24)
  })

  return res.status(200).json({
    message:"User logged in successfully",
    user:matchedUser
  })

}