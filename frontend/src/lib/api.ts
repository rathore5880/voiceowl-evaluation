import { apiClient } from "./apiClient";

export interface Transcription {
  id: string;
  audioUrl: string;
  transcription: string;
  createdAt: string;
}

export type CreateTranscriptionResponse = Transcription;

export const createTranscription = (audioUrl: string) =>
  apiClient<CreateTranscriptionResponse>("/api/transcription", {
    method: "POST",
    body: JSON.stringify({ audioUrl })
  });

export const listTranscriptions = () =>
  apiClient<Transcription[]>("/api/transcriptions");
