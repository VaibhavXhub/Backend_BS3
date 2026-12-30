import { Schema, model } from "mongoose";
import type { InferSchemaType, Types } from "mongoose";

export const userSchema = new Schema({
  id: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    trim: true,
    unique: true,
    lowercase: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  passwordHash: {
    type:String,
    required:true
  },
}
,{
    timestamps:true,
    versionKey:false
});

export type userSchema = InferSchemaType<typeof userSchema>  & {
  _id:Types.ObjectId
}

export const userModel =  model("users",userSchema)
