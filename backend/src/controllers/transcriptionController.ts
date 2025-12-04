import { Request, Response, NextFunction } from "express";
import {
  CreateTranscriptionRequest,
  CreateTranscriptionResponse
} from "../types/transcription";
import {
  createTranscription,
  getTranscriptions
} from "../services/transcriptionService";

export const handleCreateTranscription = async (
  req: Request<{}, {}, CreateTranscriptionRequest>,
  res: Response<CreateTranscriptionResponse>,
  next: NextFunction
) => {
  try {
    const { audioUrl } = req.body;
    const data = await createTranscription(audioUrl);
    res.status(201).json(data);
  } catch (err) {
    next(err);
  }
};

export const handleGetTranscriptions = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const items = await getTranscriptions();
    res.json(items);
  } catch (err) {
    next(err);
  }
};
