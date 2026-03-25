import express from "express";
import http from "http";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";

import app from "./app.js";
import { initSockets } from "./sockets/index.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

const bootstrap = async () => {
  try {
    // MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    // HTTP server
    const server = http.createServer(app);

    // CORS 
    app.use(
      cors({
        origin: "http://localhost:3000",
        credentials: true,
      })
    );

    //  SOCKET INIT 
    initSockets(server);

    // Start server
    server.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });

  } catch (err) {
    console.error("SERVER BOOTSTRAP ERROR:", err);
    process.exit(1);
  }
};

bootstrap();