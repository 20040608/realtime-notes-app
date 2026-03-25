import { Server } from "socket.io";
import jwt from "jsonwebtoken";

export const initSockets = (server) => {
  const io = new Server(server, {
    cors: {
      origin: "http://localhost:3000",
      credentials: true,
    },
  });

  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) return next(new Error("No token"));

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.user = decoded;

      next();
    } catch (err) {
      next(new Error("Unauthorized"));
    }
  });

  io.on("connection", (socket) => {
    console.log("SOCKET CONNECTED:", socket.id, socket.user?.email);

    socket.on("note:join", (noteId) => {
      if (!noteId) return;

      socket.join(noteId);

      io.to(noteId).emit("note:presence", {
        activeUsers: [
          {
            userId: socket.user.userId,
            email: socket.user.email,
          },
        ],
      });
    });

    socket.on("note:update", ({ noteId, title, content }) => {
      socket.to(noteId).emit("note:receive-update", {
        noteId,
        title,
        content,
      });
    });

    socket.on("note:cursor", ({ noteId, cursor }) => {
      socket.to(noteId).emit("note:cursor-update", {
        user: socket.user,
        cursor,
      });
    });

    socket.on("comment:create", ({ noteId, content }) => {
      socket.to(noteId).emit("comment:created", {
        note: noteId,
        content,
        user: socket.user,
        _id: Date.now().toString(),
      });
    });

    socket.on("disconnect", () => {
      console.log("SOCKET DISCONNECTED:", socket.id);
    });
  });
};