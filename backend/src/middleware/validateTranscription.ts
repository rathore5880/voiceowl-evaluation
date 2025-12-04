import { Request, Response, NextFunction } from "express";
import { isNonEmptyString, isValidUrl } from "../utils/validation";
import { CreateTranscriptionRequest } from "../types/transcription";

export const validateCreateTranscription = (
  req: Request<{}, {}, CreateTranscriptionRequest>,
  res: Response,
  next: NextFunction
) => {
  const { audioUrl } = req.body;

  if (!isNonEmptyString(audioUrl)) {
    return res.status(400).json({ message: "audioUrl is required" });
  }

  if (!isValidUrl(audioUrl)) {
    return res.status(400).json({ message: "Invalid audioUrl" });
  }

  next();
};
