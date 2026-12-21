import mongoose from "mongoose";

const likeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
      required: [true, "user is required"],
    },
    post: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Posts",
      required: [true, "Post is required "],
    },
  },
  { timestamps: true },
);


const likeModel = mongoose.model("Likes",likeSchema)

export default likeModel
