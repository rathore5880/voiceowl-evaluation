import dotenv from "dotenv";
dotenv.config();

import { createApp } from "./app";
import { connectDB } from "./config/db";
import { env } from "./config/env";
import { log } from "./utils/logger";

const start = async () => {
  try {
    await connectDB();
    const app = createApp();

    app.listen(env.port, () => {
      log.info(`Server running on port ${env.port}`);
    });
  } catch (err) {
    log.error("Server startup failed:", err);
    process.exit(1);
  }
};

start();
