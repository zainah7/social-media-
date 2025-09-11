import { Request, Response } from "express";
import Post from "../models/Post";

// Create a new post
export const createPost = async (req: Request, res: Response) => {
  try {
    const post = new Post(req.body);
    await post.save();
    res.status(201).json(post);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

// Get all posts
export const getPosts = async (req: Request, res: Response) => {
  try {
    const posts = await Post.find().populate('userId', 'firstname lastname');
    res.json(posts);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Get single post
export const getPost = async (req: Request, res: Response) => {
  try {
    const post = await Post.findById(req.params.id).populate('userId', 'firstname lastname');
    if (!post) return res.status(404).json({ error: "Post not found" });
    res.json(post);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Update post
export const updatePost = async (req: Request, res: Response) => {
  try {
    const post = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!post) return res.status(404).json({ error: "Post not found" });
    res.json(post);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

// Delete post
export const deletePost = async (req: Request, res: Response) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ error: "Post not found" });
    res.json({ message: "Post deleted" });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Get all posts for a specific user
export const getUserPosts = async (req: Request, res: Response) => {
  try {
    const posts = await Post.find({ userId: req.params.userId }).populate('userId', 'firstname lastname');
    res.json(posts);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
