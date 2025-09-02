import { Router } from "express";
import { likePost, likeComment } from "../controllers/likeController";

const router = Router();

router.post("/posts/:postId/likes", likePost);
router.post("/comments/:commentId/likes", likeComment);

export default router;
