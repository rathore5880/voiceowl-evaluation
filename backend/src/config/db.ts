import mongoose from "mongoose";
import { env } from "./env";
import { log } from "../utils/logger";

export const connectDB = async () => {
  try {
    await mongoose.connect(env.mongoUri);
    log.info("MongoDB connected");
  } catch (err) {
    log.error("MongoDB connection error:", err);
    process.exit(1);
  }
};
