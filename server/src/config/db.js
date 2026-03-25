import mongoose from "mongoose";
import { getEnv } from "./env.js";

export const connectDB = async () => {
  const env = getEnv();

  try {
    await mongoose.connect(env.mongoUri);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};