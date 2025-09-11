import { Router } from "express";
import { createPost, getPosts, getPost, updatePost, deletePost, getUserPosts } from "../controllers/postController";

const router = Router();

router.post("/", createPost);
router.get("/", getPosts);
router.get("/:id", getPost);
router.put("/:id", updatePost);
router.delete("/:id", deletePost);
router.get("/user/:userId", getUserPosts);

export default router;
