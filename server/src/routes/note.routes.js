import express from "express";
import {
  createNote,
  getNotes,
  getSingleNote,
  updateNote,
  deleteNote,
} from "../controllers/note.controller.js";

import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", createNote);
router.get("/", getNotes);
router.get("/:id", getSingleNote);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);

export default router;