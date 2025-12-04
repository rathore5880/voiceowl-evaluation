import { Request, Response, NextFunction } from "express";
import { log } from "../utils/logger";

export const errorHandler = (
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  log.error("Unexpected error:", err);

  const status = err.statusCode || 500;
  const message = err.message || "Something went wrong";

  res.status(status).json({ message });
};
