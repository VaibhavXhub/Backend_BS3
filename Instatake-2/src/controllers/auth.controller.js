import User from "../models/user.model.js";
import { generateToken,verifyToken } from "../utils/auth.utils.js";

export const registerUser = async (req,res)=>{
   const {username,email,password} = req.body
   const isUserExists = await User.findOne({
    $or:[{username:username.toLowerCase()},{email:email.toLowerCase()}]
   })

   if(isUserExists)
   {
    return res.status(404).json({
        message:"User already present"
    })
   }
   const newUser= await User.create({
    username:username.toLowerCase(),
    email:email.toLowerCase(),
    password:password.toLowerCase()
   })

   const token = generateToken({id:newUser._id,username:newUser.username})

   res.cookie("token",token,{
    httpOnly:true,
    secure:process.env.NODE_ENV ==='production',
    maxAge:24*60*60*1000,
    sameSite:"strict"
   })

   return res.status(201).json({
    message:"User registered successfully",
    user:newUser
   })
}

export const loginUser = async (req,res)=>{
    const {username,email,password}= req.body

    const isUserRegistered = await User.findOne({
        $or:[{username:username},{email:email}]
    })

    if(!isUserRegistered)
    {
        return res.status(404).json({
            message:"User is not registered register first "
        })
    }
    
    const isPasswordValid = await isUserExists.comparePassword(password)
    if(!isPasswordValid)
    {
        return res.status(404).json({
            message:"Wrong password",
        })
    }

    const token = generateToken({id:isUserRegistered._id,username:isUserRegistered.username})

    res.cookie("token",token,{
        httpOnly:true,
        sameSite:"strict",
        maxAge:24*60*60*1000,
        secure: process.env.NODE_ENV ==="production"
    })

    return res.status(200).json({
        message:"User logged in successfully",
        user:isUserRegistered
    })
}

