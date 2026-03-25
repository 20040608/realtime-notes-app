import {
  createNoteService,
  getNotesService,
  getSingleNoteService,
  updateNoteService,
  deleteNoteService,
} from "../services/note.service.js";

export const createNote = async (req, res) => {
  try {
    const note = await createNoteService(req.user.userId);
    res.status(201).json(note);
  } catch {
    res.status(500).json({ msg: "Server error" });
  }
};

export const getNotes = async (req, res) => {
  try {
    const notes = await getNotesService(req.user.userId);
    res.json(notes);
  } catch {
    res.status(500).json({ msg: "Server error" });
  }
};

export const getSingleNote = async (req, res) => {
  try {
    const note = await getSingleNoteService(
      req.params.id,
      req.user.userId
    );
    res.json(note);
  } catch (err) {
    if (err.message === "Invalid note ID") {
      return res.status(400).json({ msg: "Invalid ID" });
    }
    if (err.message === "Note not found") {
      return res.status(404).json({ msg: "Not found" });
    }
    if (err.message === "Forbidden") {
      return res.status(403).json({ msg: "Forbidden" });
    }

    res.status(500).json({ msg: "Server error" });
  }
};

export const updateNote = async (req, res) => {
  try {
    const note = await updateNoteService(
      req.params.id,
      req.user.userId,
      req.body
    );
    res.json(note);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const deleteNote = async (req, res) => {
  try {
    await deleteNoteService(req.params.id, req.user.userId);
    res.json({ msg: "Deleted" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};