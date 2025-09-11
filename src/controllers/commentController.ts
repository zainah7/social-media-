import { Request, Response } from "express";
import { comments, now, Comment } from "../data";

// Add comment to a post
export const addComment = (req: Request, res: Response) => {
  const { userId, comment: commentText } = req.body;
  const postId = Number(req.params.postId);
  
  const comment: Comment = {
    id: comments.length + 1,
    postId,
    userId,
    comment: commentText,
    createdAt: now(),
    updatedAt: now(),
  };
  
  comments.push(comment);
  res.status(201).json(comment);
};

export const deleteComment = (req: Request, res: Response) => {
  const idx = comments.findIndex((c) => c.id === Number(req.params.id));
  if (idx === -1) return res.status(404).send("Comment not found");
  comments.splice(idx, 1);
  res.send("Comment deleted");
};

export const getPostComments = (req: Request, res: Response) => {
  const postComments = comments.filter(
    (c) => c.postId === Number(req.params.postId)
  );
  res.json(postComments);
};
