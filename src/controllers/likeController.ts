import { Request, Response } from "express";
import {
  postLikes,
  commentLikes,
  now,
  PostLike,
  CommentLike,
  generateLikeId,
} from "../data";

export const likePost = (req: Request, res: Response) => {
  const userId = req.body.userId;
  const existing = postLikes.find(
    (l) => l.postId === Number(req.params.postId) && l.userId === userId
  );
  if (existing) {
    postLikes.splice(postLikes.indexOf(existing), 1);
    return res.send("Unliked post");
  }
  const like: PostLike = {
    id: generateLikeId(),
    postId: Number(req.params.postId),
    userId,
    createdAt: now(),
  };
  postLikes.push(like);
  res.json(like);
};

export const likeComment = (req: Request, res: Response) => {
  const userId = req.body.userId;
  const existing = commentLikes.find(
    (l) => l.commentId === Number(req.params.commentId) && l.userId === userId
  );
  if (existing) {
    commentLikes.splice(commentLikes.indexOf(existing), 1);
    return res.send("Unliked comment");
  }
  const like: CommentLike = {
    id: generateLikeId(),
    commentId: Number(req.params.commentId),
    userId,
    createdAt: now(),
  };
  commentLikes.push(like);
  res.json(like);
};
