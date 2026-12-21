import { Router } from "express";
import authRouter from './auth.routes.js'
import postRouter from './post.routes.js'

const router = Router()

//  ----/api/auth/....
router.use("/auth",authRouter)

//  ---- /api/posts/..
router.use("/posts",postRouter)

export default router;