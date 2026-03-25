import mongoose from "mongoose";
import Note from "../models/Note.js";

export const createNoteService = async (userId) => {
  return await Note.create({
    title: "Untitled",
    content: "",
    owner: userId,
    collaborators: [],
    lastEditedBy: userId,
  });
};

export const getNotesService = async (userId) => {
  return await Note.find({
    $or: [{ owner: userId }, { "collaborators.user": userId }],
  }).sort({ updatedAt: -1 });
};

export const getSingleNoteService = async (noteId, userId) => {
  if (!mongoose.Types.ObjectId.isValid(noteId)) {
    throw new Error("Invalid note ID");
  }

  const note = await Note.findById(noteId);

  if (!note) throw new Error("Note not found");

  if (String(note.owner) !== String(userId)) {
    throw new Error("Forbidden");
  }

  return note;
};

export const updateNoteService = async (noteId, userId, data) => {
  const note = await Note.findById(noteId);

  if (!note) throw new Error("Note not found");

  if (String(note.owner) !== String(userId)) {
    throw new Error("Forbidden");
  }

  note.title = data.title ?? note.title;
  note.content = data.content ?? note.content;

  await note.save();

  return note;
};

export const deleteNoteService = async (noteId, userId) => {
  const note = await Note.findById(noteId);

  if (!note) throw new Error("Note not found");

  if (String(note.owner) !== String(userId)) {
    throw new Error("Forbidden");
  }

  await Note.findByIdAndDelete(noteId);
};