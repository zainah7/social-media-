import { Request, Response } from "express";

let posts: { id: number; title: string }[] = [
  { id: 1, title: "Hello World" },
];

// Get all posts
export const getPosts = (req: Request, res: Response) => {
  res.json(posts);
};

// Create a new post
export const createPost = (req: Request, res: Response) => {
  const { title } = req.body;
  const newPost = { id: posts.length + 1, title };
  posts.push(newPost);
  res.status(201).json(newPost);
};
