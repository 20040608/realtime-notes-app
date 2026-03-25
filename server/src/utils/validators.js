export const isValidEmail = (email) => {
  if (!email || typeof email !== "string") return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim().toLowerCase());
};

export const isStrongEnoughPassword = (password) => {
  if (!password || typeof password !== "string") return false;
  return password.trim().length >= 6;
};

export const isValidName = (name) => {
  if (!name || typeof name !== "string") return false;
  return name.trim().length >= 2 && name.trim().length <= 50;
};

export const isValidNoteTitle = (title) => {
  if (title === undefined) return true;
  if (typeof title !== "string") return false;
  return title.trim().length <= 200;
};

export const isValidNoteContent = (content) => {
  if (content === undefined) return true;
  if (typeof content !== "string") return false;
  return content.length <= 50000;
};

export const isValidCollaboratorRole = (role) => {
  return ["editor", "viewer"].includes(role);
};