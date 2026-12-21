import { Router } from "express";
import * as noteController from "../controllers/note.controller.js"

const noteRouter= Router()

// POST api call for /api/notes
noteRouter.post("/",noteController.createNote)

// GET api call for /api/notes
noteRouter.get("/",noteController.getNotes)

// DELETE api call for /api/notes/:id
noteRouter.delete("/:id",noteController.deleteNote)

// PATCH api call for /:id
noteRouter.patch("/:id",noteController.editNote)

//SEARCH for particular title 
noteRouter.get("/search",noteController.searchNote)

export default noteRouter;