import jwt from "jsonwebtoken";
import { getEnv } from "../config/env.js";

export const socketAuthMiddleware = (socket, next) => {
  try {
    const env = getEnv();
    const token = socket.handshake.auth?.token;

    if (!token) {
      return next(new Error("Unauthorized"));
    }

    if (!env.jwtSecret) {
      return next(new Error("Server configuration error"));
    }

    const decoded = jwt.verify(token, env.jwtSecret);

    socket.user = {
      userId: decoded.userId,
      email: decoded.email,
      name: decoded.name,
    };

    return next();
  } catch (error) {
    console.error("SOCKET AUTH ERROR:", error);
    return next(new Error("Unauthorized"));
  }
};