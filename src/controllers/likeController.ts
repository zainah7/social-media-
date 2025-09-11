import { Request, Response } from "express";
import {
  postLikes,
  commentLikes,
  now,
  PostLike,
  CommentLike,
} from "../data";

// Like or unlike a post
export const likePost = (req: Request, res: Response) => {
  const userId = req.body.userId;
  const postId = Number(req.params.postId);
  
  // Check if user already liked this post
  const existing = postLikes.find(
    (l) => l.postId === postId && l.userId === userId
  );
  
  if (existing) {
    // Unlike - remove the like
    const idx = postLikes.indexOf(existing);
    postLikes.splice(idx, 1);
    return res.json({ message: "Post unliked" });
  }
  
  // Like - add new like
  const like: PostLike = {
    id: postLikes.length + 1,
    postId,
    userId,
    createdAt: now(),
  };
  
  postLikes.push(like);
  res.status(201).json(like);
};

// Like or unlike a comment
export const likeComment = (req: Request, res: Response) => {
  const userId = req.body.userId;
  const commentId = Number(req.params.commentId);
  
  // Check if user already liked this comment
  const existing = commentLikes.find(
    (l) => l.commentId === commentId && l.userId === userId
  );
  
  if (existing) {
    // Unlike - remove the like
    const idx = commentLikes.indexOf(existing);
    commentLikes.splice(idx, 1);
    return res.json({ message: "Comment unliked" });
  }
  
  // Like - add new like
  const like: CommentLike = {
    id: commentLikes.length + 1,
    commentId,
    userId,
    createdAt: now(),
  };
  
  commentLikes.push(like);
  res.status(201).json(like);
};
