const getEntityId = (value) => {
  if (!value) return null;

  if (typeof value === "string") return value;

  if (typeof value === "object") {
    if (value._id) return String(value._id);
    if (value.id) return String(value.id);
  }

  return String(value);
};

export const canReadNote = (note, userId) => {
  const currentUserId = String(userId);
  const ownerId = getEntityId(note.owner);

  if (ownerId === currentUserId) return true;

  if (!Array.isArray(note.collaborators)) return false;

  return note.collaborators.some((collab) => {
    const collaboratorUserId = getEntityId(collab.user);
    return collaboratorUserId === currentUserId;
  });
};

export const canEditNote = (note, userId) => {
  const currentUserId = String(userId);
  const ownerId = getEntityId(note.owner);

  if (ownerId === currentUserId) return true;

  if (!Array.isArray(note.collaborators)) return false;

  return note.collaborators.some((collab) => {
    const collaboratorUserId = getEntityId(collab.user);
    return (
      collaboratorUserId === currentUserId &&
      ["owner", "editor"].includes(collab.role)
    );
  });
};