import express from "express";
import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

// test protected route
router.get("/me", authMiddleware, (req, res) => {
  res.json({
    user: req.user,
  });
});

export default router;