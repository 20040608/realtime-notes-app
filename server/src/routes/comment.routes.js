import express from "express";
import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

//  GET comments for note
router.get("/notes/:noteId/comments", authMiddleware, (req, res) => {
  return res.json([]); 
});

//  CREATE comment
router.post("/notes/:noteId/comments", authMiddleware, (req, res) => {
  const { content } = req.body;

  return res.json({
    _id: Date.now().toString(),
    content,
    note: req.params.noteId,
    user: req.user,
  });
});

export default router;