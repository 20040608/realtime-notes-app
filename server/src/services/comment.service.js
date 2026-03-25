import Comment from "../models/Comment.js";
import Note from "../models/Note.js";
import { canReadNote } from "../utils/notePermissions.js";

export const createCommentService = async (noteId, userId, content) => {
  const note = await Note.findById(noteId);
  if (!note) throw new Error("Note not found");

  if (!canReadNote(note, userId)) {
    throw new Error("Forbidden");
  }

  const comment = await Comment.create({
    note: noteId,
    user: userId,
    content,
  });

  return await comment.populate("user", "name email");
};

export const getCommentsService = async (noteId, userId) => {
  const note = await Note.findById(noteId);
  if (!note) throw new Error("Note not found");

  if (!canReadNote(note, userId)) {
    throw new Error("Forbidden");
  }

  return await Comment.find({ note: noteId })
    .sort({ createdAt: -1 })
    .populate("user", "name email")
    .lean();
};

export const deleteCommentService = async (commentId, userId) => {
  const comment = await Comment.findById(commentId);

  if (!comment) throw new Error("Comment not found");

  if (String(comment.user) !== String(userId)) {
    throw new Error("Forbidden");
  }

  await Comment.findByIdAndDelete(commentId);
};