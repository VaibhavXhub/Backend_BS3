import noteModel from "../models/note.model.js";

// POST API
export const createNote = async (req, res) => {
  const { title, description } = req.body;

  const note = await noteModel.create({ title, description });

  return res.status(201).json({
    message: "Note created successfully",
    note,
  });
};

//GET API
export const getNotes = async (req, res) => {
  const notes = await noteModel.find();
  return res.status(200).json({
    message: "Fetched Notes",
    notes: notes,
  });
};

// DELETE API
export const deleteNote = async (req, res) => {
  const index = req.params.id;
  await noteModel.findByIdAndDelete(index);
  return res.status(200).json({
    message: "Note deleted successfully",
  });
};

// PATCH API
export const editNote = async (req, res) => {
  const { id } = req.params;
  const { description } = req.body;
  await noteModel.findByIdAndUpdate(id, { description });
  return res.status(200).json({
    message: "Note edited successfully",
    note: await noteModel.findById(id),
  });
};
// SEARCH by title

export const searchNote = async (req, res) => {
  const query = req.query.q;
  if (typeof query !== "string" || !query.trim()) {
    return res.status(400).json({
      message: "Search query is required",
    });
  }
  let matched;
  try {
    matched = await noteModel.find({
      $or: [
        { title: { $regex: query.trim(), $options: "i" } },
        { description: { $regex: query.trim(), $options: "i" } },
      ],
    });
  } catch (error) {
    console.error(error); // error for any database connection or any internaal server issue
    return res.status(500).json({
      message: "Internal server Error",
    });
  }

  if (!matched.length) {
    return res.status(200).json({
      message: "No note found with such keyword",
      notes: matched,
    });
  }

  return res.status(200).json({
    message: "Notes found successfully",
    notes: matched,
  });
};
