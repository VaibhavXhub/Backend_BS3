# all the routes made are here 


# AUTH ROUTES
--> /api/auth/register (POST)   DONE
--> /api/auth/login    (POST)   DONE

# POST ROUTES (all protected)
--> /api/posts/        (POST)// create post  DONE
--> /api/posts/        (GET) // get the posts of logged in user   DONE
--> /api/posts/:userId (GET) // get the posts of a specific user by user id DONE

# COMMENTS (all protected)
--> /api/posts/comment/:postId (POST) // write a comment on a post 
--> /api/posts/comment/:postId/:commentId (POST) //write a reply on a specific comment 
--> /api/posts/comment/:postId (GET) // get all the parent comments of a post 
--> /api/posts/comment/:postId/:commentId (GET) //watch the replies on a specific comment 

# LIKE (protected)
--> /api/posts/like/:postId (POST) // like a comment 
