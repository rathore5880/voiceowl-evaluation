export interface CreateTranscriptionRequest {
  audioUrl: string;
}

export interface TranscriptionData {
  id: string;
  audioUrl: string;
  transcription: string;
  createdAt: string;
}

export type CreateTranscriptionResponse = TranscriptionData;
