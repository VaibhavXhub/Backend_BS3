import express from "express";
import mongoose, { connect } from "mongoose";
import postModel from "./models/post.model.js";
import noteModel from "../../002-notes-with-mongo/models/note.model.js";

const app = express();
app.use(express.json());

// databse connection -> schema creation(models) -> API creation
const connectDB = async () => {
  await mongoose.connect("mongodb://localhost:27017/Practice-Post");
  console.log("Connected to the database ");
};
connectDB();

// POST
app.post("/api/posts", async (req, res) => {
  const { title, Caption, Hashtags, Image } = req.body;
  await postModel.create({ title, Caption, Hashtags, Image });
  res.status(201).json({
    message: "Post created successfully",
  });
});
//GET
app.get("/api/posts", async (req, res) => {
  const posts = await postModel.find();
  res.status(200).json({
    message: "Post fetched successfully",
    posts: posts,
  });
});
// DELETE
app.delete("/api/posts/:id", async (req, res) => {
  const id = req.params.id;
  await postModel.findByIdAndDelete(id);
  res.status(200).json({
    message: "Post deleted successfully",
  });
});
//PATCH
app.patch("/api/posts/:id", async (req, res) => {
  const id = req.params.id;
  const { Caption } = req.body;
  await postModel.findByIdAndUpdate(id, { Caption });
  res.status(200).json({
    message: "Post updated successfully",
    Updated_Post: await postModel.findById(id),
  });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
