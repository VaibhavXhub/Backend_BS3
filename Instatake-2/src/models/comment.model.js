import mongoose from "mongoose";

const commentSchema = await mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Users",
    required: [true, "User is required"],
  },
  post: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Posts",
    required: [true, "User is required"],
  },
  parentComment:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Comments",
    default:null
  },
  comment:{
    type:String,
    required:[true,"Comment is required"],
    trim:true,
    maxlength: [300, "Comment cannot exceed 300 characters"],
  }
},{
    timestamps:true
});

const commentModel = mongoose.model("Comments",commentSchema)

export default commentModel
