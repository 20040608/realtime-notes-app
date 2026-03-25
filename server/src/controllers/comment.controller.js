import {
  createCommentService,
  deleteCommentService,
  getCommentsService,
} from "../services/comment.service.js";

export const createComment = async (req, res) => {
  try {
    const comment = await createCommentService(
      req.params.id,
      req.user.userId,
      req.body.content
    );
    res.json(comment);
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
};

export const getComments = async (req, res) => {
  try {
    const comments = await getCommentsService(
      req.params.id,
      req.user.userId
    );
    res.json(comments);
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
};

export const deleteComment = async (req, res) => {
  try {
    await deleteCommentService(
      req.params.commentId,
      req.user.userId
    );
    res.json({ msg: "Deleted" });
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
};