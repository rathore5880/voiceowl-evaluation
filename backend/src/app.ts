import express from "express";
import cors from "cors";
import transcriptionRoutes from "./routes/transcriptionRoutes";
import { errorHandler } from "./middleware/errorHandler";

export const createApp = () => {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/", (_req, res) => {
    res.send("API is running");
  });

  app.use("/api", transcriptionRoutes);

  app.use(errorHandler);

  return app;
};
