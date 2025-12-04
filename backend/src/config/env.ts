const toNumber = (val: string | undefined, fallback: number) => {
  const n = Number(val);
  return Number.isFinite(n) ? n : fallback;
};

export const env = {
  port: toNumber(process.env.PORT, 4000),
  mongoUri: process.env.MONGO_URI || "mongodb://127.0.0.1:27017/voiceowl_eval",
  dummyTranscription: process.env.DUMMY_TRANSCRIPTION_TEXT || "transcribed text",
  download: {
    maxRetries: toNumber(process.env.DOWNLOAD_MAX_RETRIES, 3),
    retryDelayMs: toNumber(process.env.DOWNLOAD_RETRY_DELAY_MS, 300)
  }
};
