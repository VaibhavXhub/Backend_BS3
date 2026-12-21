import { Router } from "express";
import noteRouter from "./notes.routes.js";

const indexRouter= Router()

indexRouter.use('/notes',noteRouter)

export default indexRouter;

