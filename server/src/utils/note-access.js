export const canReadNote = (note, userId) => {
  const ownerId = String(note.owner);
  if (ownerId === String(userId)) return true;

  return note.collaborators.some(
    (collab) => String(collab.user) === String(userId)
  );
};

export const canEditNote = (note, userId) => {
  const ownerId = String(note.owner);
  if (ownerId === String(userId)) return true;

  return note.collaborators.some(
    (collab) =>
      String(collab.user) === String(userId) &&
      ["owner", "editor"].includes(collab.role)
  );
};