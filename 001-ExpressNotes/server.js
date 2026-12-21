import express from "express";

const app = express();
app.use(express.json());
const PORT = 3000;

const notes = [];
// post api here
app.post("/api/notes", (req, res) => {
  const data = req.body;
  notes.push(data);
  //   console.log(data);
  res.status(201).json({
    message: "note created successfully",
    note: data,
  });
});
// get api code here
app.get("/api/notes", (req, res) => {
  res.status(200).json({
    message: "notes fetched successfully",
    notes: notes,
  });
});
// delete api code here
app.delete("/api/notes/:index", (req, res) => {
  const index = Number(req.params.index);
  if (index > 0 && index < notes.length) {
    notes.splice(index, 1);
    res.status(200).json({
      message: "Note deleted successfully",
    });
  } else {
    res.status(400).json({
      message: "Note dnot found",
    });
  }
});
// PATCH(update description of the note ) api here
app.patch("/api/notes/:index", (req, res) => {
  const index = req.params.index;
  const { description } = req.body;
  notes[index].description = description;
  res.status(200).json({
    message:"note updated successfully",
    notes:notes
  })
});
//PUT api code here 
app.put("/api/notes/:index",(req,res)=>{
const index= req.params.index
const newNote= req.body

notes[index]=newNote;
res.status(200).json({
    message:"Note changed successfully",
    notes:notes
})
})

app.listen(PORT, () => {
  console.log(`the server is running on the port ${PORT}`);
});
