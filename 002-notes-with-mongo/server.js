import express from "express";
import mongoose from "mongoose";
import noteModel from "./models/note.model.js";

const app = express();
app.use(express.json()); // middleware

// database connect function
let connectDB = async () => {
  await mongoose.connect("mongodb://localhost:27017/NotesMongo");
  console.log("connected to Mongo db ");
};
connectDB();

// POST
app.post("/api/notes", async (req, res) => {
  const { title, description } = req.body;

  await noteModel.create({ title, description }); // creating a new note inside the mongo db
  res.status(201).json({
    message: "Note created successfully",
  });
});

// GET
app.get("/api/notes", async (req, res) => {
  const notes = await noteModel.find();
  res.status(200).json({
    message: "Notes fetched successfully from the database!!",
    notes:notes
  });
});

//DELETE 
app.delete("/api/notes/:id",async (req,res)=>{
    const id = req.params.id
    await noteModel.findByIdAndDelete(id); // deleting the node using the note model 
    res.status(200).json({
        message:"Note delete successfully"
    })

})

// PATCH
app.patch("/api/notes/:id", async (req,res)=>{
    const id = req.params.id;
    const { description } = req.body;
    await noteModel.findByIdAndUpdate(id , {description});
    res.status(200).json({
        message:"Note updates successfully",
        note: await noteModel.findById(id)
    })
})

app.put("/api/notes/:id", async (req,res)=>{
    const id = req.params.id;
    const { title, description } = req.body;
    await noteModel.findByIdAndUpdate(id , {title,description});
    res.status(200).json({
        message:"Note updates successfully",
        note: await noteModel.findById(id)
    })
})

app.listen(3000, () => {
  console.log("Server listening on port 3000");
});
