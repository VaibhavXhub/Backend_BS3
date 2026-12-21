import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import userModel from "../models/user.model.js";

export const registerUser = async (req, res) => {
  const { username, email, password } = req.body;
  // check if user already exists

  const isUserExists = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  if (isUserExists)
    return res.status(400).json({
      message: "User already exists",
    }); // user exist karta h to code yhi ruk jayega

  const hashedPassword = await bcrypt.hash(password, 10);

  // now create the user the new user with the hashed password

  const user = await userModel.create({
    username,
    email,
    password: hashedPassword,
  });
  // assign a jwt token for the user using jwt.sign

  const token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );

  // setting http only cookie for the browser
  res.cookie("token", token, {
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 24,
  });

  // 201 user create response
  return res.status(201).json({
    message: "User registered Successfully",
  });
};

export const getCurrentUser = async (req, res) => {
  // sabse pehle token extract krke identity identify karege
  const token = req.cookies?.token; // if token exists it will come in thie variable otherwise null

  if (!token) {
    return res.status(404).json({
      message: "Invalid token",
    });
  }

  let decoded; // if token received then verify it with the esicting token in the env file

  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET); // verify the user based on token
  } catch (error) {
    return res.status(401).json({
      message: "Invalid token",
    });
  }

  // Find the user in MongoDB by decoded.id using userModel.findById(decoded.id)

  const user = await userModel.findById(decoded.id);

  if (!user) {
    return res.status(404).json({
      message: "Invalid token",
    });
  }

  return res.status(200).json({
    message: "User found successfully",
    User: user,
  });
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  const matchedUser = await userModel.findOne({ email });

  if (!matchedUser) {
    return res.status(404).json({
      message: "User not found ",
    });
  }

  const comparePass = await bcrypt.compare(password, matchedUser.password);

  if (!comparePass) {
    return res.status(401).json({
      message: "Invalid Password",
    });
  }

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
};
