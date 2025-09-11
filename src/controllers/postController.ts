import { Request, Response } from "express";
import { posts, now, Post } from "../data";

// Create a new post
export const createPost = (req: Request, res: Response) => {
  const { userId, title, content, pictures } = req.body;
  
  const post: Post = {
    id: posts.length + 1,
    userId,
    title,
    content,
    pictures,
    createdAt: now(),
    updatedAt: now()
  };
  
  posts.push(post);
  res.status(201).json(post);
};

// Get all posts
export const getPosts = (req: Request, res: Response) => {
  res.json(posts);
};

// Get single post
export const getPost = (req: Request, res: Response) => {
  const post = posts.find(p => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(post);
};

// Update post
export const updatePost = (req: Request, res: Response) => {
  const idx = posts.findIndex(p => p.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Post not found" });
  
  posts[idx] = { ...posts[idx], ...req.body, updatedAt: now() };
  res.json(posts[idx]);
};

// Delete post
export const deletePost = (req: Request, res: Response) => {
  const idx = posts.findIndex(p => p.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Post not found" });
  
  posts.splice(idx, 1);
  res.json({ message: "Post deleted" });
};

// Get all posts for a specific user
export const getUserPosts = (req: Request, res: Response) => {
  const userPosts = posts.filter(p => p.userId === Number(req.params.userId));
  res.json(userPosts);
};
