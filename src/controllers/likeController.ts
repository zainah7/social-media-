import { Request, Response } from "express";
import { PostLike, CommentLike } from "../models/Like";

// Like or unlike a post
export const likePost = async (req: Request, res: Response) => {
  try {
    const userId = req.body.userId;
    const postId = req.params.postId;
    
    // Check if user already liked this post
    const existing = await PostLike.findOne({ postId, userId });
    
    if (existing) {
      // Unlike - remove the like
      await PostLike.findByIdAndDelete(existing._id);
      return res.json({ message: "Post unliked" });
    }
    
    // Like - add new like
    const like = new PostLike({ postId, userId });
    await like.save();
    res.status(201).json(like);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

// Like or unlike a comment
export const likeComment = async (req: Request, res: Response) => {
  try {
    const userId = req.body.userId;
    const commentId = req.params.commentId;
    
    // Check if user already liked this comment
    const existing = await CommentLike.findOne({ commentId, userId });
    
    if (existing) {
      // Unlike - remove the like
      await CommentLike.findByIdAndDelete(existing._id);
      return res.json({ message: "Comment unliked" });
    }
    
    // Like - add new like
    const like = new CommentLike({ commentId, userId });
    await like.save();
    res.status(201).json(like);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};
