Backend – Express + TypeScript

This is a small API service used for the VoiceOwl evaluation.

What it does
- Accepts an audio file URL.
- Pretends to download it and generates a dummy transcription.
- Stores { audioUrl, transcription, createdAt } in MongoDB.
- Exposes endpoints to create and list transcriptions.

Endpoints
- POST /api/transcription
  - Body: { "audioUrl": "https://example.com/sample.mp3" }
  - Response: { id, audioUrl, transcription, createdAt }

- GET /api/transcriptions
  - Returns an array of stored transcriptions (latest first).

Running locally
1. Go to the backend folder:
   cd backend

2. Update MONGO_URI in .env if needed.

3. Install dependencies:
   npm install

4. Start the dev server:
   npm run dev

Notes
- The "download" is mocked using axios with a simple retry.
- Transcription text is a fixed string taken from DUMMY_TRANSCRIPTION_TEXT.
