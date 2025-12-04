import { Transcription } from "../models/Transcription";
import { downloadWithRetry } from "../utils/httpClient";
import { env } from "../config/env";
import { TranscriptionData } from "../types/transcription";

const toData = (doc: any): TranscriptionData => ({
  id: doc._id.toString(),
  audioUrl: doc.audioUrl,
  transcription: doc.transcription,
  createdAt: doc.createdAt.toISOString()
});

export const createTranscription = async (
  audioUrl: string
): Promise<TranscriptionData> => {
  await downloadWithRetry(audioUrl);

  const doc = await Transcription.create({
    audioUrl,
    transcription: env.dummyTranscription
  });

  return toData(doc);
};

export const getTranscriptions = async (): Promise<TranscriptionData[]> => {
  const docs = await Transcription.find().sort({ createdAt: -1 });
  return docs.map(toData);
};
