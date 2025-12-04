import { Schema, model, Document } from "mongoose";

export interface TranscriptionDocument extends Document {
  audioUrl: string;
  transcription: string;
  createdAt: Date;
}

const TranscriptionSchema = new Schema<TranscriptionDocument>({
  audioUrl: {
    type: String,
    required: true
  },
  transcription: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export const Transcription = model<TranscriptionDocument>(
  "Transcription",
  TranscriptionSchema
);
