import { Request, Response } from "express";
import Comment from "../models/Comment";

// Add comment to a post
export const addComment = async (req: Request, res: Response) => {
  try {
    const { userId, comment: commentText } = req.body;
    const postId = req.params.postId;
    
    const comment = new Comment({
      postId,
      userId,
      comment: commentText
    });
    
    await comment.save();
    res.status(201).json(comment);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

// Delete comment
export const deleteComment = async (req: Request, res: Response) => {
  try {
    const comment = await Comment.findByIdAndDelete(req.params.id);
    if (!comment) return res.status(404).json({ error: "Comment not found" });
    res.json({ message: "Comment deleted" });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Get all comments for a post
export const getPostComments = async (req: Request, res: Response) => {
  try {
    const comments = await Comment.find({ postId: req.params.postId })
      .populate('userId', 'firstname lastname');
    res.json(comments);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
