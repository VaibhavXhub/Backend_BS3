import mongoose from "mongoose";

const postSchema = await mongoose.Schema({
  user: {
    type:mongoose.Schema.Types.ObjectId,
    ref:"Users",
    required:[true,"User is required"]
  },
  media:{
    url:{
        type:String,
        required:[true,"Media URL is required"]
    },
    mediaType:{
        type:String,
        enum:["image","video"],
        required:[true,"Media type is required"]
    },
    caption:{
        type:String,
        trim:true,
        maxLength:[2200,"Caption can not exceede 2200 characters"]
    }
  }
});

const postModel = mongoose.model("Posts",postModel);


export default postModel;
