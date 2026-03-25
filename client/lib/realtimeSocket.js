import { io } from "socket.io-client";
import { getToken } from "@/lib/auth";

let socket = null;

export const getRealtimeSocket = () => {
  if (socket) return socket;

  socket = io("http://localhost:5000", {
    auth: {
      token: getToken(),
    },
    transports: ["websocket"],
  });

  return socket;
};