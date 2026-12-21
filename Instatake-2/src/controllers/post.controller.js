import Post from "../models/post.model.js";
import Comment from "../models/comment.model.js";
import Like from "../models/like.model.js";

export const createPost = async (req, res) => {
  const user = req.user;
  const caption = req.body.caption;
  const files = req.files;

  const media = files.map((file) => ({
    url: `uploads/${file.filename}`,
    mediaType: file.mimetype.stattsWIth("image") ? "image" : "video",
  }));

  const newPost = await Post.create({
    userId: user.id,
    media: media,
    caption: caption,
  });

  return res.status(201).json({
    message: "New post created",
    data: {
      newPost,
    },
  });
};

export const getPosts = async (req, res) => {
  const user = req.user;
  const posts = await Post.find({
    user: user.id,
  });

  if (!posts) {
    return res.status(404).json({
      message: "No posts found",
    });
  }

  return res.status(200).json({
    message: "Posts fetched successfully",
    data: {
      userPosts: posts,
    },
  });
};

export const getPostsByID = async (req, res) => {
  const userId = req.params.userId;
  const posts = await Post.find({
    user: userId,
  });

  if (!posts) {
    return res.status(404).json({
      message: "No posts found",
    });
  }

  return res.status(200).json({
    message: "Posts fetched successfully",
    totalPosts: posts.length,
    data: {
      posts,
    },
  });
};

// ----------------> comments <-------------------\

export const createComment = async (req, res) => {
  const user = req.user;
  const { comment } = req.body;
  const postId = req.params.postId;
  const isPostExists = await Post.findById(postId);
  if (!isPostExists) {
    return res.status(404).json({
      message: "Post not found ",
    });
  }
  const newComment = await Comment.create({
    user: user.id,
    post: postId,
    comment: comment,
  });

  return res.status(201).json({
    message: "Comment added successfully",
    data: {
      newComment,
    },
  });
};

export const createCommentReply = async (req, res) => {
  const user = req.user;
  const { postId, parentCommentId } = req.params;
  const reply = req.body.comment;

  const isPostExists = await Post.findById(postId);
  const isCommentExists = await comment.findByOne({
    _id: parentCommentId,
    post: postId,
  });

  if (!isPostExists) {
    return res.status(404).json({
      message: "Post not found",
    });
  }

  if (!isCommentExists) {
    return res.status(404).json({
      message: "Parent comment not found ",
    });
  }

  const newReply = await Comment.create({
    user: user.id,
    post: postId,
    parentComment: parentCommentId,
    comment: reply,
  });

  return res.status(201).json({
    message: "Reply added",
    data: {
      newreply,
    },
  });
};

export const getParentComments = async (req, res) => {
  const user = req.user;
  const postId = req.params.postId;

  const post = await Post.findById(postId);

  if (!post) {
    return res.status(404).json({
      message: "Post not found ",
    });
  }

  const parentComments = await Comment.find({
    post: postId,
    parentComment: null,
  });

  return res.status(200).json({
    message: "Comments fetched",
    data: {
      user: user,
      parentComments,
    },
  });
};

export const getReplies = async (req, res) => {
  const { postId, parentCommentId } = req.params;
  const post = await Post.findById(postId);

  if (!post) {
    return res.status(404).json({
      message: "Post not found",
    });
  }

  const parentComment = await Comment.findById(parentCommentId);

  if (!parentComment) {
    return res.status(404).json({
      message: "Parent coment not found",
    });
  }

  const replies = await Comment.find({
    post: postId,
    parentComment: parentCommentId,
  });

  return res.status(200).json({
    message: "Replies fetched ",
    data: {
      replies,
    },
  });
};

// ----------------------------------- LIke -------------------------------------------->

export const likePost = async (req, res) => {
  const user = req.user;
  const { postId } = req.params;

  const post = await Post.findById(postId);

  if (!post) {
    return res.status(404).json({
      message: "Post not found",
    });
  }

  const isAlreadyLiked = await Like.find({
    user:user.id,
    post:postId
  })

  if(isAlreadyLiked)
  {

    await Like.findByIdAndDelete(isAlreadyLiked._id)
    return res.status(200).json({
      message:"Like removed",
      data:{
        LikeId:isAlreadyLiked._id,
        idLiked:false,
      }
    })
  }

  const newLike = await Like.create({
    user:user,
    post:postId
  })

   return res.status(200).json({
        message:"Post liked successfully",
        data:{
            likeId:like.id,
            isLiked:true
        }
    })
};
