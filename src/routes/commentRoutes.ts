import { Router } from "express";
import {
  addComment,
  deleteComment,
  getPostComments,
} from "../controllers/commentController";

const router = Router();

router.post("/posts/:postId/comments", addComment);
router.delete("/comments/:id", deleteComment);
router.get("/posts/:postId/comments", getPostComments);

export default router;
