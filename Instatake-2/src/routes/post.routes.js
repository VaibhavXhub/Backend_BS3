import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import multer from "multer";
import * as postControllers from '../controllers/post.controller.js'

const postRouter = Router();

const diskStorage = multer.diskStorage({
    destination:(req,file,cb)=>{
    cb(null,"/public/uploads")
    },
    filename:(req,file,cb)=>{
        const uniquePrefix = Date.now()+"-"+Math.round(Math.random()*1e9);
        cb(null,uniquePrefix+"-"+file.originalname)
    }
})

const upload = multer({storage:diskStorage})

/**
 * @method POST 
 * @route /api/posts/
 * @access PROTECTED
 */

router.post("/",authenticate,upload.array("files",10),postControllers.createPost)


/**
 * @method GET 
 * @route /api/posts/
 * @access PROTECTED
 */

router.get("/",authenticate,postControllers.getPosts)  // posts of the logged in user



/**
 * @method GET 
 * @route /api/posts/:userId
 * @access PROTECTED
 */


router.get("/:userID",authenticate,postControllers.getPostsByID)

/**
 * @method POST
 * @access PRIVATE
 * @route /api/posts/comments/:postId   -> create a comment
 */

router.post("/comments/:postId",authenticate,postControllers.createComment)


/**
 * @method POST
 * @access PRIVATE
 * @route /api/posts/comments/:postId   -> create reply of a comment
 */

router.post("/comments/:postId:commentId",authenticate,postControllers.createCommentReply)


/**
 * @method GET
 * @access PRIVATE
 * @route /api/posts/comments/:postId   -> get parent comments under a post 
 */

router.get("/comments/:postId",authenticate,postControllers.get)

/**
 * @method POST
 * @access PRIVATE
 * @route /api/posts/comments/:postId:commentId   -> create reply of a comment
 */

router.get("/comments/:postId/:commentId",authenticate)



/**
 * @method POST
 * @route /api/posts/like/:postId
 * @description like a specific post 
 * @access Private
 */

router.post("/like/:postId",authenticate, )


export default router;