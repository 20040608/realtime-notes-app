import { io } from "socket.io-client";
import { getToken } from "./auth";

export const createSocket = () => {
  return io("http://localhost:5000", {
    auth: {
      token: getToken(),
    },
    transports: ["websocket"],
  });
};