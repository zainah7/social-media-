import { Request, Response } from "express";

export const getUsers = (req: Request, res: Response) => {
  res.json([{ id: 1, name: "John Doe" }]);
};

export const createUser = (req: Request, res: Response) => {
  const newUser = req.body;
  res.status(201).json({ message: "User created", user: newUser });
};
