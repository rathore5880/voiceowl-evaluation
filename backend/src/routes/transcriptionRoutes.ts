import { Router } from "express";
import {
  handleCreateTranscription,
  handleGetTranscriptions
} from "../controllers/transcriptionController";
import { validateCreateTranscription } from "../middleware/validateTranscription";

const router = Router();

router.post(
  "/transcription",
  validateCreateTranscription,
  handleCreateTranscription
);

router.get("/transcriptions", handleGetTranscriptions);

export default router;
