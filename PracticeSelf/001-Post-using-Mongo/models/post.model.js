import mongoose from "mongoose";

const postSchema= new mongoose.Schema({
    title:String,
    Caption:String,
    Hashtags:Array,
    Image:String,
})

const postModel= mongoose.model("post",postSchema);

export default postModel;